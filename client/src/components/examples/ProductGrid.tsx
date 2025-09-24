import ProductGrid from '../ProductGrid';

export default function ProductGridExample() {
  return (
    <ProductGrid 
      selectedCategory="all"
      onAddToCart={(id) => console.log('Added to cart:', id)}
      onWhatsAppOrder={(product) => console.log('WhatsApp order:', product)}
    />
  );
}