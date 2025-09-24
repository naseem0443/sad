import { useMemo } from 'react';
import ProductCard from './ProductCard';
import { useQuery } from '@tanstack/react-query';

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

interface ProductGridProps {
  selectedCategory?: string;
  onAddToCart?: (productId: string) => void;
  onWhatsAppOrder?: (product: { id: string; name: string; price: number }) => void;
}

export default function ProductGrid({ selectedCategory = "all", onAddToCart, onWhatsAppOrder }: ProductGridProps) {
  // Fetch products from database
  const { data: products = [], isLoading, error } = useQuery<Product[]>({
    queryKey: ['/api/products']
  });

  // Filter and transform products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter(product => product.isActive && product.stock > 0);
    
    if (selectedCategory !== "all") {
      filtered = filtered.filter(product => 
        product.fabric.toLowerCase() === selectedCategory.toLowerCase()
      );
    }
    
    // Transform to match ProductCard interface
    return filtered.map(product => ({
      id: product.id,
      name: product.name,
      description: product.description,
      price: parseInt(product.price),
      originalPrice: product.originalPrice ? parseInt(product.originalPrice) : undefined,
      image: product.image,
      category: product.fabric.toLowerCase(),
      fabric: product.fabric
    }));
  }, [products, selectedCategory]);

  if (isLoading) {
    return (
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="bg-muted rounded-lg aspect-[3/4] mb-4"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded w-3/4"></div>
                  <div className="h-3 bg-muted rounded w-1/2"></div>
                  <div className="h-6 bg-muted rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center py-12">
            <p className="text-destructive text-lg" data-testid="text-error">
              Error loading products. Please try again later.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-12 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onAddToCart={onAddToCart}
              onWhatsAppOrder={onWhatsAppOrder}
            />
          ))}
        </div>
        
        {filteredProducts.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg" data-testid="text-no-products">
              No products found in this category.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}