import Header from '../Header';

export default function HeaderExample() {
  return <Header onCategoryChange={(category) => console.log('Category changed to:', category)} currentCategory="all" />;
}