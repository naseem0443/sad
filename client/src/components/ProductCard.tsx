import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Phone, ShoppingCart } from "lucide-react";

interface ProductCardProps {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  fabric: string;
  onAddToCart?: (productId: string) => void;
  onWhatsAppOrder?: (product: { id: string; name: string; price: number }) => void;
}

export default function ProductCard({
  id,
  name,
  description,
  price,
  originalPrice,
  image,
  category,
  fabric,
  onAddToCart,
  onWhatsAppOrder
}: ProductCardProps) {
  const handleAddToCart = () => {
    console.log('Adding to cart:', id);
    onAddToCart?.(id);
  };

  const handleWhatsAppOrder = async () => {
    const product = { id, name, price, fabric, description };
    console.log('WhatsApp order:', product);
    onWhatsAppOrder?.(product);
    
    // Create enhanced WhatsApp message
    const productDetails = `
Product: ${name}
Fabric: ${fabric}
Description: ${description}
Price: ₦${price.toLocaleString()}
${originalPrice ? `Original Price: ₦${originalPrice.toLocaleString()}` : ''}
Product ID: ${id}`;

    const message = `Hello SHAAD-n-SHIFA! 👋

I'm interested in ordering:${productDetails}

Please let me know about:
• Available sizes
• Delivery options and timeline
• Payment methods
• Any customization options

Thank you!`;
    
    // Save order to database first
    try {
      const orderData = {
        productId: id,
        quantity: 1,
        totalAmount: price.toString(),
        whatsappMessage: message,
        status: 'pending'
      };
      
      await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
    } catch (error) {
      console.log('Order tracking failed, but continuing with WhatsApp');
    }
    
    const whatsappUrl = `https://wa.me/2348147485879?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <Card className="group hover-elevate overflow-hidden" data-testid={`card-product-${id}`}>
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
          data-testid={`img-product-${id}`}
        />
        <div className="absolute top-3 left-3">
          <span className="bg-primary text-primary-foreground px-2 py-1 text-xs rounded-md font-medium" data-testid={`badge-category-${id}`}>
            {fabric}
          </span>
        </div>
      </div>
      
      <CardContent className="p-4">
        <h3 className="font-semibold text-lg mb-2 line-clamp-2" data-testid={`text-product-name-${id}`}>
          {name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3 line-clamp-2" data-testid={`text-product-description-${id}`}>
          {description}
        </p>
        
        <div className="flex items-center gap-2 mb-4">
          <span className="text-xl font-bold text-primary" data-testid={`text-price-${id}`}>
            ₦{price.toLocaleString()}
          </span>
          {originalPrice && (
            <span className="text-sm text-muted-foreground line-through" data-testid={`text-original-price-${id}`}>
              ₦{originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2">
          <Button
            onClick={handleAddToCart}
            variant="outline"
            className="w-full gap-2"
            data-testid={`button-add-cart-${id}`}
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </Button>
          <Button
            onClick={handleWhatsAppOrder}
            variant="default"
            className="w-full gap-2"
            data-testid={`button-whatsapp-${id}`}
          >
            <Phone className="w-4 h-4" />
            Order via WhatsApp
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}