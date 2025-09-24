import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Star, Users, Award } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-4xl font-serif font-bold mb-6" data-testid="text-about-title">
              About SHAAD-n-SHIFA
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="text-about-description">
              Bridging cultures through fashion, we bring you the finest traditional kurta pajamas 
              that celebrate both Indian heritage and Nigerian elegance.
            </p>
          </div>

          {/* Story Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div>
              <h2 className="text-2xl font-serif font-bold mb-4" data-testid="text-our-story-title">Our Story</h2>
              <p className="text-muted-foreground mb-4 leading-relaxed" data-testid="text-our-story-content">
                SHAAD-n-SHIFA was born from a passion for traditional craftsmanship and a vision to make 
                authentic Indian and Nigerian clothing accessible to everyone. Our name reflects our mission: 
                "Shaad" meaning joy and "Shifa" meaning healing through the beauty of traditional wear.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Each piece in our collection is carefully selected and crafted with premium fabrics, 
                ensuring that you experience both comfort and elegance in every garment.
              </p>
            </div>
            <div className="bg-muted/30 rounded-lg p-8">
              <h3 className="text-xl font-semibold mb-4" data-testid="text-mission-title">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed" data-testid="text-mission-content">
                To preserve and celebrate traditional clothing while making it accessible for modern lifestyles. 
                We believe that everyone deserves to experience the comfort and elegance of authentic 
                traditional wear, regardless of where they are in the world.
              </p>
            </div>
          </div>

          {/* Values Section */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            <Card className="text-center">
              <CardContent className="p-6">
                <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2" data-testid="text-value-quality-title">Quality</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-value-quality-content">
                  Premium fabrics and traditional craftsmanship in every piece
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Star className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2" data-testid="text-value-authenticity-title">Authenticity</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-value-authenticity-content">
                  Traditional designs that honor cultural heritage
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2" data-testid="text-value-community-title">Community</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-value-community-content">
                  Building connections through shared cultural appreciation
                </p>
              </CardContent>
            </Card>
            
            <Card className="text-center">
              <CardContent className="p-6">
                <Award className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="font-semibold mb-2" data-testid="text-value-excellence-title">Excellence</h3>
                <p className="text-sm text-muted-foreground" data-testid="text-value-excellence-content">
                  Commitment to superior service and customer satisfaction
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Contact CTA */}
          <div className="text-center bg-primary/5 rounded-lg p-8">
            <h3 className="text-2xl font-serif font-bold mb-4" data-testid="text-contact-cta-title">
              Experience Traditional Elegance
            </h3>
            <p className="text-muted-foreground mb-6" data-testid="text-contact-cta-description">
              Discover our collection and find the perfect kurta pajama for any occasion
            </p>
            <a href="https://wa.me/2348147485879" target="_blank" rel="noopener noreferrer"
               className="inline-block bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover-elevate active-elevate-2"
               data-testid="button-contact-whatsapp">
              Get in Touch via WhatsApp
            </a>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}