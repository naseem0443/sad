import ProductCard from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="max-w-sm">
      <ProductCard
        id="1"
        name="Premium Coral Kurta Set"
        description="Traditional cotton kurta with matching pajama in elegant coral color"
        price={2999}
        originalPrice={3499}
        image="/api/placeholder/300/400"
        category="men"
        fabric="Cotton"
        onAddToCart={(id) => console.log('Added to cart:', id)}
        onWhatsAppOrder={(product) => console.log('WhatsApp order:', product)}
      />
    </div>
  );
}