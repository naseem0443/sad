import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';
import { LogOut, Plus, Edit, Trash2, Upload, Package, ShoppingCart, Users } from 'lucide-react';
import ThemeToggle from '@/components/ThemeToggle';
import logoImage from "@assets/logo_1755949907989-DcJzKOES_1758538142483.png";

interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  originalPrice?: string;
  categoryId: string;
  fabric: string;
  image: string;
  isActive: boolean;
  stock: number;
  createdAt: string;
}

interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

interface Order {
  id: string;
  customerName?: string;
  customerPhone?: string;
  whatsappMessage?: string;
  productId: string;
  quantity: number;
  totalAmount: string;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [activeTab, setActiveTab] = useState('products');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Form states
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    categoryId: '',
    fabric: 'Cotton',
    stock: 0,
    isActive: true
  });
  const [imageFile, setImageFile] = useState<File | null>(null);

  // Check authentication
  const { data: authCheck, isLoading: authLoading } = useQuery<{isAuthenticated: boolean}>({
    queryKey: ['/api/admin/check'],
    retry: false,
    queryFn: async () => {
      const response = await fetch('/api/admin/check', {
        credentials: 'include' // Include cookies for session
      });
      return response.json();
    }
  });

  useEffect(() => {
    if (!authLoading && !authCheck?.isAuthenticated) {
      setLocation('/admin/login');
    }
  }, [authCheck, authLoading, setLocation]);

  // Fetch data
  const { data: products = [] } = useQuery<Product[]>({
    queryKey: ['/api/products'],
    enabled: authCheck?.isAuthenticated
  });

  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
    enabled: authCheck?.isAuthenticated
  });

  const { data: orders = [] } = useQuery<Order[]>({
    queryKey: ['/api/orders'],
    enabled: authCheck?.isAuthenticated
  });

  // Mutations
  const logoutMutation = useMutation({
    mutationFn: async () => {
      const response = await fetch('/api/admin/logout', { 
        method: 'POST',
        credentials: 'include'
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Logged out successfully"
      });
      setLocation('/admin/login');
    }
  });

  const createProductMutation = useMutation({
    mutationFn: async (data: FormData) => {
      const response = await fetch('/api/products', {
        method: 'POST',
        body: data
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to create product');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Product created successfully"
      });
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      resetForm();
      setShowAddProduct(false);
    },
    onError: (error: any) => {
      toast({
        title: "Error creating product",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const updateProductMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: FormData }) => {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PUT',
        body: data
      });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to update product');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Product updated successfully"
      });
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      resetForm();
      setEditingProduct(null);
    },
    onError: (error: any) => {
      toast({
        title: "Error updating product",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const deleteProductMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Failed to delete product');
      }
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Product deleted successfully"
      });
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    }
  });

  // Setup default categories
  useEffect(() => {
    if (categories.length === 0 && authCheck?.isAuthenticated) {
      const defaultCategories = [
        { name: 'Cotton', slug: 'cotton', description: 'Cotton kurta pajamas' },
        { name: 'Linen', slug: 'linen', description: 'Linen kurta pajamas' },
        { name: 'Silk', slug: 'silk', description: 'Silk kurta pajamas' }
      ];

      defaultCategories.forEach(async (cat) => {
        try {
          const response = await fetch('/api/categories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(cat)
          });
          if (response.ok) {
            console.log(`Created category: ${cat.name}`);
          }
        } catch (error) {
          // Category might already exist
        }
      });
      
      // Refetch categories after creating defaults
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ['/api/categories'] });
      }, 1000);
    }
  }, [categories, authCheck, queryClient]);

  const resetForm = () => {
    setProductForm({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      categoryId: '',
      fabric: 'Cotton',
      stock: 0,
      isActive: true
    });
    setImageFile(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const formData = new FormData();
    Object.entries(productForm).forEach(([key, value]) => {
      formData.append(key, value.toString());
    });
    
    if (imageFile) {
      formData.append('image', imageFile);
    }

    if (editingProduct) {
      updateProductMutation.mutate({ id: editingProduct.id, data: formData });
    } else {
      createProductMutation.mutate(formData);
    }
  };

  const startEdit = (product: Product) => {
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice || '',
      categoryId: product.categoryId,
      fabric: product.fabric,
      stock: product.stock,
      isActive: product.isActive
    });
    setEditingProduct(product);
    setShowAddProduct(true);
  };

  if (authLoading) {
    return <div className="min-h-screen bg-background flex items-center justify-center">
      <div data-testid="text-loading">Loading...</div>
    </div>;
  }

  if (!authCheck?.isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img src={logoImage} alt="SHAAD-n-SHIFA" className="h-10 w-auto" />
            <div>
              <h1 className="text-xl font-serif font-bold" data-testid="text-admin-title">Admin Dashboard</h1>
              <p className="text-sm text-muted-foreground" data-testid="text-admin-subtitle">SHAAD-n-SHIFA Management</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="outline" size="sm" onClick={() => logoutMutation.mutate()} data-testid="button-logout">
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Navigation Tabs */}
        <div className="flex gap-2 mb-6">
          <Button
            variant={activeTab === 'products' ? 'default' : 'outline'}
            onClick={() => setActiveTab('products')}
            data-testid="tab-products"
          >
            <Package className="w-4 h-4 mr-2" />
            Products ({products.length})
          </Button>
          <Button
            variant={activeTab === 'orders' ? 'default' : 'outline'}
            onClick={() => setActiveTab('orders')}
            data-testid="tab-orders"
          >
            <ShoppingCart className="w-4 h-4 mr-2" />
            Orders ({orders.length})
          </Button>
        </div>

        {/* Products Tab */}
        {activeTab === 'products' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-semibold" data-testid="text-products-header">Product Management</h2>
              <Button onClick={() => setShowAddProduct(true)} data-testid="button-add-product">
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>

            {/* Add/Edit Product Form */}
            {showAddProduct && (
              <Card>
                <CardHeader>
                  <CardTitle data-testid="text-form-title">
                    {editingProduct ? 'Edit Product' : 'Add New Product'}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name" data-testid="label-product-name">Product Name</Label>
                        <Input
                          id="name"
                          value={productForm.name}
                          onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                          required
                          data-testid="input-product-name"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="fabric" data-testid="label-fabric">Fabric</Label>
                        <Select value={productForm.fabric} onValueChange={(value) => setProductForm(prev => ({ ...prev, fabric: value }))}>
                          <SelectTrigger data-testid="select-fabric">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Cotton">Cotton</SelectItem>
                            <SelectItem value="Linen">Linen</SelectItem>
                            <SelectItem value="Silk">Silk</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="price" data-testid="label-price">Price (₦)</Label>
                        <Input
                          id="price"
                          type="number"
                          value={productForm.price}
                          onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                          required
                          data-testid="input-price"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="originalPrice" data-testid="label-original-price">Original Price (₦)</Label>
                        <Input
                          id="originalPrice"
                          type="number"
                          value={productForm.originalPrice}
                          onChange={(e) => setProductForm(prev => ({ ...prev, originalPrice: e.target.value }))}
                          data-testid="input-original-price"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="stock" data-testid="label-stock">Stock</Label>
                        <Input
                          id="stock"
                          type="number"
                          value={productForm.stock}
                          onChange={(e) => setProductForm(prev => ({ ...prev, stock: parseInt(e.target.value) || 0 }))}
                          required
                          data-testid="input-stock"
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="image" data-testid="label-image">Product Image</Label>
                        <Input
                          id="image"
                          type="file"
                          accept="image/*"
                          onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                          data-testid="input-image"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="description" data-testid="label-description">Description</Label>
                      <Textarea
                        id="description"
                        value={productForm.description}
                        onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                        rows={3}
                        required
                        data-testid="textarea-description"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button
                        type="submit"
                        disabled={createProductMutation.isPending || updateProductMutation.isPending}
                        data-testid="button-save-product"
                      >
                        {editingProduct ? 'Update' : 'Create'} Product
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => {
                          resetForm();
                          setShowAddProduct(false);
                          setEditingProduct(null);
                        }}
                        data-testid="button-cancel"
                      >
                        Cancel
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="overflow-hidden" data-testid={`card-product-${product.id}`}>
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-product-${product.id}`}
                    />
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold line-clamp-2" data-testid={`text-product-name-${product.id}`}>
                        {product.name}
                      </h3>
                      <Badge variant={product.isActive ? 'default' : 'secondary'} data-testid={`badge-status-${product.id}`}>
                        {product.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2" data-testid={`text-description-${product.id}`}>
                      {product.description}
                    </p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-primary" data-testid={`text-price-${product.id}`}>
                        ₦{parseInt(product.price).toLocaleString()}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${product.id}`}>
                          ₦{parseInt(product.originalPrice).toLocaleString()}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" data-testid={`badge-fabric-${product.id}`}>{product.fabric}</Badge>
                      <span className="text-sm text-muted-foreground" data-testid={`text-stock-${product.id}`}>
                        Stock: {product.stock}
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => startEdit(product)} data-testid={`button-edit-${product.id}`}>
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline" 
                        onClick={() => deleteProductMutation.mutate(product.id)}
                        data-testid={`button-delete-${product.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold" data-testid="text-orders-header">Order Management</h2>
            
            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id} data-testid={`card-order-${order.id}`}>
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold" data-testid={`text-order-id-${order.id}`}>
                            Order #{order.id.slice(-8)}
                          </span>
                          <Badge data-testid={`badge-order-status-${order.id}`}>
                            {order.status}
                          </Badge>
                        </div>
                        {order.customerName && (
                          <p className="text-sm" data-testid={`text-customer-${order.id}`}>
                            Customer: {order.customerName}
                          </p>
                        )}
                        {order.customerPhone && (
                          <p className="text-sm" data-testid={`text-phone-${order.id}`}>
                            Phone: {order.customerPhone}
                          </p>
                        )}
                        <p className="text-sm text-muted-foreground" data-testid={`text-order-date-${order.id}`}>
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg" data-testid={`text-order-total-${order.id}`}>
                          ₦{parseInt(order.totalAmount).toLocaleString()}
                        </p>
                        <p className="text-sm text-muted-foreground" data-testid={`text-quantity-${order.id}`}>
                          Qty: {order.quantity}
                        </p>
                      </div>
                    </div>
                    {order.whatsappMessage && (
                      <div className="mt-3 p-3 bg-muted rounded-md">
                        <p className="text-sm" data-testid={`text-message-${order.id}`}>
                          Message: {order.whatsappMessage}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
              
              {orders.length === 0 && (
                <Card>
                  <CardContent className="p-8 text-center">
                    <Users className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground" data-testid="text-no-orders">
                      No orders yet
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}