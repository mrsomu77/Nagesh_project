import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, X, Phone, MapPin, Heart, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'Shop', href: '/shop' },
  { name: 'Categories', href: '/categories' },
  { name: 'Bulk Enquiry', href: '/bulk-enquiry' },
  { name: 'Contact Us', href: '/contact' },
];

export const Header: React.FC = () => {
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleSignOut = async () => {
    await logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      {/* Top utility bar */}
      <div className="bg-steel-dark text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="hidden md:flex items-center gap-6">
              <Link to="/orders" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <MapPin className="w-4 h-4" />
                Track Order
              </Link>
              <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                +91 98765 43210
              </a>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-muted-foreground">Free shipping on orders over ₹2000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-background">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20 gap-4">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 shrink-0">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xl">M</span>
              </div>
              <span className="font-display font-bold text-xl hidden sm:block">MechShop</span>
            </Link>

            {/* Search bar - Desktop */}
            <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl mx-4">
              <div className="relative w-full">
                <Input
                  type="text"
                  placeholder="Search for aluminium profiles, bearings, fasteners..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-11 pl-4 pr-12 rounded-lg border-border focus:border-primary"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="absolute right-1 top-1 h-9 w-9 bg-primary hover:bg-industrial-orange-dark"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </form>

            {/* Right side actions */}
            <div className="flex items-center gap-2 lg:gap-4">
              {/* Wishlist */}
              <Link to="/wishlist" className="hidden md:flex items-center gap-2 p-2 hover:bg-muted rounded-lg transition-colors">
                <Heart className="w-5 h-5" />
              </Link>

              {/* Cart */}
              <Link to="/cart" className="relative flex items-center gap-2 p-2 hover:bg-muted rounded-lg transition-colors">
                <ShoppingCart className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                    {itemCount > 99 ? '99+' : itemCount}
                  </span>
                )}
              </Link>

              {/* User menu */}
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2">
                      <User className="w-5 h-5" />
                      <span className="hidden lg:block max-w-24 truncate">
                        {user?.name || user?.email}
                      </span>
                      <ChevronDown className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem asChild>
                      <Link to="/account">My Account</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/orders">My Orders</Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link to="/wishlist">Wishlist</Link>
                    </DropdownMenuItem>

                                          {user.role === "admin" && (
                                            <>
                                              <DropdownMenuSeparator />
                                              <DropdownMenuItem asChild>
                                                <Link to="/admin">Admin Dashboard</Link>
                                              </DropdownMenuItem>
                                              <DropdownMenuItem asChild>
                                                <Link to="/admin/Products">Manage Products</Link>
                                              </DropdownMenuItem>
                                                                      <DropdownMenuItem asChild>
                                                <Link to="/admin/Users">Manage Users</Link>
                                              </DropdownMenuItem>
                                                                      <DropdownMenuItem asChild>
                                                <Link to="/admin/Orders">Manage Orders</Link>
                                              </DropdownMenuItem>
                                            </>
                                          )}
                      

                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Link to="/login">
                  <Button className="bg-primary hover:bg-industrial-orange-dark">
                    <User className="w-4 h-4 mr-2" />
                    <span className="hidden sm:inline">Login</span>
                  </Button>
                </Link>
              )}

              {/* Mobile menu button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation bar - Desktop */}
      <nav className="hidden md:block bg-muted border-t border-border">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-1 h-12">
            {navigationLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className="nav-link px-4 py-2 rounded-md hover:bg-background transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-background border-t border-border animate-fade-in">
          <div className="container mx-auto px-4 py-4">
            {/* Mobile search */}
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-11 pl-4 pr-12"
                />
                <Button
                  type="submit"
                  size="icon"
                  className="absolute right-1 top-1 h-9 w-9 bg-primary hover:bg-industrial-orange-dark"
                >
                  <Search className="w-4 h-4" />
                </Button>
              </div>
            </form>

            {/* Mobile navigation */}
            <nav className="flex flex-col gap-1">
              {navigationLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="px-4 py-3 rounded-lg hover:bg-muted transition-colors font-medium"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};
