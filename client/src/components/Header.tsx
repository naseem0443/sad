import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, Phone, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import logoImage from "@assets/logo_1755949907989-DcJzKOES_1758538142483.png";

interface HeaderProps {
  onCategoryChange?: (category: string) => void;
  currentCategory?: string;
}

export default function Header({ onCategoryChange, currentCategory = "all" }: HeaderProps) {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories = [
    { id: "all", label: "All Products" },
    { id: "cotton", label: "Cotton" },
    { id: "silk", label: "Silk" },
    { id: "linen", label: "Linen" }
  ];

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/products", label: "Products" },
    { path: "/about", label: "About" },
    { path: "/contact", label: "Contact" }
  ];

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        {/* Top bar with contact info */}
        <div className="flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border">
          <div className="flex items-center gap-4">
            <a href="tel:+2348147485879" className="flex items-center gap-2 hover-elevate px-2 py-1 rounded-md" data-testid="link-phone">
              <Phone className="w-4 h-4" />
              +234 814 748 5879
            </a>
          </div>
          <div className="flex items-center gap-2">
            <a href="https://www.instagram.com/indian_clothes_in_lagos/" target="_blank" rel="noopener noreferrer" className="hover-elevate p-2 rounded-md" data-testid="link-instagram">
              <Instagram className="w-4 h-4" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=61579739514388" target="_blank" rel="noopener noreferrer" className="hover-elevate p-2 rounded-md" data-testid="link-facebook">
              <Facebook className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Main header */}
        <div className="flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3" data-testid="link-home">
            <img src={logoImage} alt="SHAAD-n-SHIFA" className="h-12 w-auto" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path} className={`text-sm font-medium transition-colors hover:text-primary ${
                location === item.path ? "text-primary" : "text-foreground"
              }`} data-testid={`nav-${item.label.toLowerCase()}`}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            <a href="https://wa.me/2348147485879" target="_blank" rel="noopener noreferrer">
              <Button variant="default" className="gap-2" data-testid="button-whatsapp-order">
                <Phone className="w-4 h-4" />
                Order via WhatsApp
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            <Menu className="w-5 h-5" />
          </Button>
        </div>

        {/* Category Filters */}
        {location === "/" && (
          <div className="flex items-center gap-2 pb-4 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={currentCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => onCategoryChange?.(category.id)}
                className="flex-shrink-0"
                data-testid={`filter-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        )}

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border pt-4 pb-4">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path} className={`text-sm font-medium transition-colors hover:text-primary ${
                  location === item.path ? "text-primary" : "text-foreground"
                }`} onClick={() => setMobileMenuOpen(false)} data-testid={`mobile-nav-${item.label.toLowerCase()}`}>
                  {item.label}
                </Link>
              ))}
              <a href="https://wa.me/2348147485879" target="_blank" rel="noopener noreferrer" className="w-full">
                <Button variant="default" className="w-full gap-2" data-testid="mobile-button-whatsapp-order">
                  <Phone className="w-4 h-4" />
                  Order via WhatsApp
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}