import { useState, useEffect } from "react";
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Men', 'Women', 'Kids', 'Accessories', 'Bags', 'Brands', 'Sale', 'New'];

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "shadow-medium backdrop-blur-md bg-background/95" : "bg-background"
    )}>
      {/* Announcement Bar */}
      {/* <div className="bg-secondary border-b border-border">
        <div className="container-custom">
          <div className="flex items-center justify-center py-2 text-xs text-muted-foreground">
            <span className="hidden sm:inline">Welcome to Metro Shoes | </span>
            <span className="font-medium">Get 5% Extra Discount on App</span>
            <span className="hidden sm:inline"> | Store Locator / Login</span>
          </div>
        </div>
      </div> */}

      {/* Main Header */}
      <div className="bg-background border-b border-border">
        <div className="container-custom">
          <div className="flex items-center justify-between h-16 lg:h-18">
            {/* Mobile Menu Button */}
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>

            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-2xl font-bold text-primary">
              ZaySoo
              </a>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="text-sm font-medium text-foreground hover:text-accent transition-fast relative group"
                >
                  {item}
                  {/* {item === 'Sale' && (
                    <span className="absolute -top-1 -right-3 bg-destructive text-destructive-foreground text-xs px-1 rounded">
                      %
                    </span>
                  )}
                  {item === 'New' && (
                    <span className="absolute -top-1 -right-2 bg-accent text-accent-foreground text-xs px-1 rounded">
                      •
                    </span>
                  )} */}
                </a>
              ))}
            </nav>

            {/* Right Actions */}
            <div className="flex items-center space-x-2">
              {/* Search */}
              <div className={cn(
                "relative transition-all duration-300",
                searchExpanded ? "w-64" : "w-auto"
              )}>
                <input
                  type="text"
                  placeholder="Search products..."
                  className={cn(
                    "transition-all duration-300 bg-secondary border border-border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring",
                    searchExpanded ? "w-full" : "w-0 opacity-0 lg:w-48 lg:opacity-100"
                  )}
                  onFocus={() => setSearchExpanded(true)}
                  onBlur={() => setSearchExpanded(false)}
                />
                <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground lg:hidden" />
              </div>

              <Button variant="ghost" size="icon" className="lg:hidden">
                <Search className="h-5 w-5" />
              </Button>

              {/* Desktop Icons */}
              <div className="hidden lg:flex items-center space-x-1">
                <Button variant="ghost" size="icon">
                  <Heart className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon">
                  <User className="h-5 w-5" />
                </Button>
                <Button variant="ghost" size="icon" className="relative">
                  <ShoppingBag className="h-5 w-5" />
                  {/* <span className="absolute -top-1 -right-0 bg-accent text-accent-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    2
                  </span> */}
                </Button>
              </div>

              {/* Mobile Cart */}
              <Button variant="ghost" size="icon" className="lg:hidden relative">
                <ShoppingBag className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 bg-accent text-accent-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  
                </span>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-b border-border shadow-large">
          <div className="container-custom py-4">
            <nav className="space-y-4">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`/${item.toLowerCase()}`}
                  className="block text-sm font-medium text-foreground hover:text-accent transition-fast py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 border-t border-border flex space-x-4">
                <Button variant="ghost" size="sm">
                  <Heart className="h-4 w-4 mr-2" />
                  Wishlist
                </Button>
                <Button variant="ghost" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Account
                </Button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;