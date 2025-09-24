import { useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ProductGrid from '@/components/ProductGrid';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    console.log('Category changed to:', category);
  };

  const handleAddToCart = (productId: string) => {
    console.log('Added to cart:', productId);
    // todo: remove mock functionality - integrate with real cart
  };

  const handleWhatsAppOrder = (product: { id: string; name: string; price: number }) => {
    console.log('WhatsApp order:', product);
    // todo: remove mock functionality - integrate with real WhatsApp API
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
      
      <main>
        <HeroSection onCategoryChange={handleCategoryChange} />
        <ProductGrid 
          selectedCategory={selectedCategory}
          onAddToCart={handleAddToCart}
          onWhatsAppOrder={handleWhatsAppOrder}
        />
      </main>
      
      <Footer />
    </div>
  );
}