import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ThemeToggle from '@/components/ThemeToggle';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Phone, Instagram, Facebook, Mail, MapPin, Clock, Star, Users } from 'lucide-react';

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      <div className="fixed top-4 right-4 z-50">
        <ThemeToggle />
      </div>
      
      <Header />
      
      <main className="py-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-serif font-bold mb-4" data-testid="text-contact-title">
              Contact Us
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto" data-testid="text-contact-subtitle">
              We'd love to hear from you. Get in touch with us for any questions about our products or custom orders.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3" data-testid="text-primary-contact-title">
                    <Phone className="w-5 h-5 text-primary" />
                    Primary Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <p className="font-medium mb-2" data-testid="text-whatsapp-label">WhatsApp (Preferred)</p>
                      <a href="https://wa.me/2348147485879" target="_blank" rel="noopener noreferrer"
                         className="text-primary hover:underline text-lg" data-testid="link-whatsapp-contact">
                        +234 814 748 5879
                      </a>
                      <p className="text-sm text-muted-foreground mt-1" data-testid="text-whatsapp-description">
                        Best way to reach us for orders and inquiries
                      </p>
                    </div>
                    <div>
                      <p className="font-medium mb-2" data-testid="text-phone-label">Phone Call</p>
                      <a href="tel:+2348147485879" className="text-foreground hover:text-primary" data-testid="link-phone-contact">
                        +234 814 748 5879
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3" data-testid="text-social-media-title">
                    <Instagram className="w-5 h-5 text-primary" />
                    Social Media
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Instagram className="w-4 h-4" />
                      <a href="https://www.instagram.com/indian_clothes_in_lagos/" target="_blank" rel="noopener noreferrer"
                         className="text-primary hover:underline" data-testid="link-instagram-contact">
                        @indian_clothes_in_lagos
                      </a>
                    </div>
                    <div className="flex items-center gap-3">
                      <Facebook className="w-4 h-4" />
                      <a href="https://www.facebook.com/profile.php?id=61579739514388" target="_blank" rel="noopener noreferrer"
                         className="text-primary hover:underline" data-testid="link-facebook-contact">
                        SHAAD-n-SHIFA Facebook
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3" data-testid="text-business-hours-title">
                    <Clock className="w-5 h-5 text-primary" />
                    Business Hours
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span data-testid="text-monday-friday">Monday - Friday</span>
                      <span data-testid="text-weekday-hours">9:00 AM - 7:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span data-testid="text-saturday">Saturday</span>
                      <span data-testid="text-saturday-hours">10:00 AM - 6:00 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span data-testid="text-sunday">Sunday</span>
                      <span data-testid="text-sunday-hours">12:00 PM - 5:00 PM</span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mt-3" data-testid="text-timezone-note">
                    All times are in West Africa Time (WAT)
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle data-testid="text-quick-actions-title">Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button 
                    className="w-full justify-start gap-3" 
                    onClick={() => window.open('https://wa.me/2348147485879?text=Hi! I would like to place an order.', '_blank')}
                    data-testid="button-place-order"
                  >
                    <Phone className="w-4 h-4" />
                    Place an Order
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start gap-3"
                    onClick={() => window.open('https://wa.me/2348147485879?text=Hi! I have a question about your products.', '_blank')}
                    data-testid="button-product-inquiry"
                  >
                    <Mail className="w-4 h-4" />
                    Product Inquiry
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start gap-3"
                    onClick={() => window.open('https://wa.me/2348147485879?text=Hi! I would like to discuss a custom order.', '_blank')}
                    data-testid="button-custom-order"
                  >
                    <Star className="w-4 h-4" />
                    Custom Order
                  </Button>
                  
                  <Button 
                    variant="outline" 
                    className="w-full justify-start gap-3"
                    onClick={() => window.open('https://wa.me/2348147485879?text=Hi! I need help with sizing.', '_blank')}
                    data-testid="button-sizing-help"
                  >
                    <Users className="w-4 h-4" />
                    Sizing Help
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3" data-testid="text-location-title">
                    <MapPin className="w-5 h-5 text-primary" />
                    Location
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground" data-testid="text-location-content">
                    Based in Lagos, Nigeria
                  </p>
                  <p className="text-sm text-muted-foreground mt-2" data-testid="text-delivery-note">
                    We offer delivery across Nigeria and international shipping options
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle data-testid="text-why-whatsapp-title">Why WhatsApp?</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    <li data-testid="text-whatsapp-benefit-1">• Instant communication and quick responses</li>
                    <li data-testid="text-whatsapp-benefit-2">• Easy to share product images and details</li>
                    <li data-testid="text-whatsapp-benefit-3">• Personalized service and custom orders</li>
                    <li data-testid="text-whatsapp-benefit-4">• Real-time order tracking and updates</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}