import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return <HeroSection onCategoryChange={(category) => console.log('Category changed to:', category)} />;
}