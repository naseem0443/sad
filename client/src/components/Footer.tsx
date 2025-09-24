import { Phone, Instagram, Facebook, Mail, MapPin } from "lucide-react";
import logoImage from "@assets/logo_1755949907989-DcJzKOES_1758538142483.png";

export default function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src={logoImage} alt="SHAAD-n-SHIFA" className="h-10 w-auto" />
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Discover our exquisite collection of handcrafted kurta pajamas, blending traditional Indian & Nigerian elegance with contemporary comfort.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/indian_clothes_in_lagos/" target="_blank" rel="noopener noreferrer" 
                 className="bg-background p-3 rounded-lg hover-elevate border border-border" data-testid="footer-link-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/profile.php?id=61579739514388" target="_blank" rel="noopener noreferrer"
                 className="bg-background p-3 rounded-lg hover-elevate border border-border" data-testid="footer-link-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://wa.me/2348147485879" target="_blank" rel="noopener noreferrer"
                 className="bg-primary text-primary-foreground p-3 rounded-lg hover-elevate" data-testid="footer-link-whatsapp">
                <Phone className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-foreground mb-4" data-testid="text-quick-links-title">Quick Links</h3>
            <ul className="space-y-3">
              <li><a href="/" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-home">Home</a></li>
              <li><a href="/products" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-products">Products</a></li>
              <li><a href="/about" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-about">About Us</a></li>
              <li><a href="/contact" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-contact">Contact</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-foreground mb-4" data-testid="text-contact-info-title">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-muted-foreground">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <a href="tel:+2348147485879" className="hover:text-primary transition-colors" data-testid="footer-contact-phone">
                  +234 814 748 5879
                </a>
              </li>
              <li className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span data-testid="footer-contact-email">info@shaadnshifa.com</span>
              </li>
              <li className="flex items-start gap-3 text-muted-foreground">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5" />
                <span data-testid="footer-contact-address">Lagos, Nigeria</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-center md:text-left">
            <p className="text-muted-foreground text-sm" data-testid="text-copyright">
              © 2024 SHAAD-n-SHIFA. All rights reserved.
            </p>
            <p className="text-muted-foreground text-xs mt-1">
              Designed and managed by <a href="https://hirenaseem.tech" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">hirenaseem.tech</a>
            </p>
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="/privacy" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-privacy">
              Privacy Policy
            </a>
            <a href="/terms" className="text-muted-foreground hover:text-primary transition-colors" data-testid="footer-link-terms">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}