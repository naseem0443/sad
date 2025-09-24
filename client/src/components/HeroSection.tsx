interface HeroSectionProps {
  onCategoryChange?: (category: string) => void;
}

export default function HeroSection({ onCategoryChange }: HeroSectionProps) {
  return (
    <section className="relative py-16 px-4 bg-gradient-to-br from-primary/5 to-secondary/10">
      <div className="container mx-auto text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6" data-testid="text-hero-title">
            Our Collection
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed" data-testid="text-hero-description">
            Each piece is carefully crafted with premium fabrics and traditional techniques,
            ensuring comfort and elegance for every occasion.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => onCategoryChange?.('cotton')}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="button-shop-cotton"
            >
              Shop Cotton Collection
            </button>
            <button
              onClick={() => onCategoryChange?.('silk')}
              className="border border-primary text-primary px-8 py-3 rounded-lg font-medium hover-elevate active-elevate-2 transition-all"
              data-testid="button-shop-silk"
            >
              Explore Silk Range
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}