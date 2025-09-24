import { useState } from 'react';
import Header from '@/components/Header';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    console.log('Category changed to:', category);
  };

  const handleAddToCart = (productId: string) => {
    console.log('Added to cart:', productId);
    // todo: remove mock functionality
  };

  const handleWhatsAppOrder = (product: { id: string; name: string; price: number }) => {
    console.log('WhatsApp order:', product);
    // todo: remove mock functionality
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <Header 
        onCategoryChange={handleCategoryChange}
        currentCategory={selectedCategory}
      />
      
      <main className="py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-serif font-bold mb-8" data-testid="text-products-title">
            Our Complete Collection
          </h1>
          <ProductGrid 
            selectedCategory={selectedCategory}
            onAddToCart={handleAddToCart}
            onWhatsAppOrder={handleWhatsAppOrder}
          />
        </div>
      </main>
      
      <Footer />
    </div>
  );
}