import { Button } from "./ui/button";
import { Menu, X, ShoppingCart, Shield } from "lucide-react";
import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { useCart } from "./CartContext";
import logoImage from 'figma:asset/9ba924ac5d4f35f69b4f35790956421f4e208b45.png';

interface HeaderProps {
  onNavigate: (page: string) => void;
  currentPage: string;
  onAdminClick?: () => void;
}

export function Header({ onNavigate, currentPage, onAdminClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { getCartCount } = useCart();

  // Add scroll detection for header shadow with debouncing
  useEffect(() => {
    let ticking = false;
    
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 10;
          setIsScrolled(scrolled);
          
          // Close mobile menu when scrolling
          if (mobileMenuOpen && scrolled) {
            setMobileMenuOpen(false);
          }
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  const handleNavClick = (page: string) => {
    setMobileMenuOpen(false);
    onNavigate(page);
    
    // Ensure smooth scroll to top for mobile navigation
    setTimeout(() => {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth'
      });
    }, 50);
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "pricing", label: "Pricing" },
    { id: "products", label: "Products" },
    { id: "blog", label: "Blog" },
    { id: "about", label: "About" },
    { id: "support", label: "Get Support" }
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`transition-all duration-300 border-b ${
        isScrolled 
          ? 'header-scrolled border-primary-cyan/40' 
          : 'border-primary-cyan/30'
      }`}
      style={{ 
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 9999,
        background: isScrolled ? 'rgba(10, 10, 15, 0.98)' : 'rgba(0, 0, 0, 0.85)',
        backdropFilter: isScrolled ? 'blur(16px)' : 'blur(6px)',
        WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'blur(6px)',
        boxShadow: isScrolled 
          ? '0 4px 20px rgba(0, 0, 0, 0.7), 0 0 40px rgba(0, 191, 255, 0.25)' 
          : '0 2px 10px rgba(0, 0, 0, 0.3)',
        minHeight: '80px',
        transition: 'all 0.3s ease-in-out'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0"
          >
            <button 
              onClick={() => handleNavClick("home")}
              className="flex items-center space-x-3 hover:scale-105 transition-transform"
            >
              <img 
                src={logoImage} 
                alt="DishaGB Hosting" 
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="text-xl font-bold text-white">
                DishaGB Hosting
              </span>
            </button>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex space-x-1">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  currentPage === item.id 
                    ? 'text-primary-cyan font-semibold' 
                    : 'text-medium-contrast hover:text-primary-cyan'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.label}
                {currentPage === item.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-primary-cyan/20 border border-primary-cyan/40 rounded-lg"
                    initial={false}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-primary-cyan to-primary-orange transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 ${
                  currentPage === item.id ? 'scale-x-100' : ''
                }`}></div>
              </motion.button>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Cart Button */}
            <motion.button
              onClick={() => handleNavClick("cart")}
              className="relative p-3 text-text-muted hover:text-primary-cyan transition-colors rounded-lg hover:bg-primary-cyan/10 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <ShoppingCart size={20} />
              {getCartCount() > 0 && (
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-gradient-to-r from-primary-red to-primary-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold animate-pulse-bright"
                >
                  {getCartCount()}
                </motion.div>
              )}
            </motion.button>

            {/* Admin Button */}
            {onAdminClick && (
              <motion.button
                onClick={onAdminClick}
                className="relative p-3 text-text-muted hover:text-primary-cyan transition-colors rounded-lg hover:bg-primary-cyan/10 group"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                title="Admin Panel"
              >
                <Shield size={20} />
                <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-primary-cyan/20 to-primary-red/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.button>
            )}

            {/* Get Support Button */}
            <Button 
              onClick={() => handleNavClick("support")}
              className="bg-gradient-to-r from-primary-cyan to-primary-red text-white px-6 py-2 rounded-lg hover:from-primary-red hover:to-primary-orange transition-all duration-300"
            >
              Get Support
            </Button>
          </div>

          {/* Mobile Actions */}
          <div className="lg:hidden flex items-center">
            {/* Mobile Menu Button */}
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-text-muted hover:text-primary-cyan transition-colors rounded-lg hover:bg-primary-cyan/10"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={false}
          animate={{
            height: mobileMenuOpen ? "auto" : 0,
            opacity: mobileMenuOpen ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="lg:hidden overflow-hidden border-t border-primary-cyan/30 mobile-menu-dropdown"
          style={{
            background: isScrolled ? 'rgba(10, 10, 15, 0.98)' : 'rgba(0, 0, 0, 0.95)',
            backdropFilter: isScrolled ? 'blur(16px)' : 'blur(6px)',
            WebkitBackdropFilter: isScrolled ? 'blur(16px)' : 'blur(6px)',
            boxShadow: isScrolled 
              ? '0 8px 32px rgba(0, 0, 0, 0.7), 0 0 20px rgba(0, 191, 255, 0.2)' 
              : '0 2px 10px rgba(0, 0, 0, 0.3)',
            borderLeft: '1px solid rgba(0, 191, 255, 0.1)',
            borderRight: '1px solid rgba(0, 191, 255, 0.1)',
            borderBottom: isScrolled ? '1px solid rgba(0, 191, 255, 0.3)' : '1px solid rgba(0, 191, 255, 0.2)',
            zIndex: 9998,
            transition: 'all 0.3s ease-in-out'
          }}
        >
          <div className="py-4 space-y-2 mobile-menu-background" style={{
            borderRadius: '0 0 12px 12px'
          }}>
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-left px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg ${
                  currentPage === item.id 
                    ? 'text-primary-cyan bg-primary-cyan/10 border border-primary-cyan/30 mobile-menu-text' 
                    : 'mobile-menu-text-muted hover:text-primary-cyan hover:bg-primary-cyan/5'
                }`}
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.label}
              </motion.button>
            ))}
            <div className="pt-4 border-t border-primary-cyan/20 space-y-3">
              {/* Mobile Cart Button */}
              <motion.button
                onClick={() => handleNavClick("cart")}
                className="w-full flex items-center justify-between px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg mobile-menu-text-muted hover:text-primary-cyan hover:bg-primary-cyan/5 border border-primary-cyan/20 hover:border-primary-cyan/40"
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center">
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Cart
                </div>
                {getCartCount() > 0 && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="bg-gradient-to-r from-primary-red to-primary-orange text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold animate-pulse-bright"
                  >
                    {getCartCount()}
                  </motion.div>
                )}
              </motion.button>
              
              {/* Mobile Admin Button */}
              {onAdminClick && (
                <motion.button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onAdminClick();
                  }}
                  className="w-full flex items-center justify-center px-4 py-3 text-sm font-medium transition-all duration-300 rounded-lg mobile-menu-text-muted hover:text-primary-cyan hover:bg-primary-cyan/5 border border-primary-cyan/20 hover:border-primary-cyan/40"
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Shield className="w-4 h-4 mr-2" />
                  Admin Panel
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Glow Effect */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-cyan to-transparent"></div>
    </motion.header>
  );
}