
import { useState, useCallback, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { navItems } from './navigation';
import DesktopNav from './DesktopNav';
import MobileMenu from './MobileMenu';
import TopBar from './TopBar';
import { useScroll } from '@/hooks/use-scroll';

const Header = () => {
  const isScrolled = useScroll();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState<Record<string, boolean>>({});
  const location = useLocation();

  // Reset mobile menu state when route changes
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenDropdowns({});
    
    // When route changes, scroll to top with offset for header
    window.scrollTo({
      top: 0,
      behavior: 'instant'
    });
  }, [location]);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(prev => !prev);
    // Toggle body scroll
    document.body.style.overflow = !isMobileMenuOpen ? 'hidden' : '';
  }, [isMobileMenuOpen]);

  const toggleDropdown = useCallback((name: string) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  }, []);

  const isDropdownOpen = useCallback((name: string) => !!openDropdowns[name], [openDropdowns]);

  return (
    <header 
      className={cn(
        'sticky top-0 w-full z-40 bg-white transition-all duration-300',
        isScrolled ? 'shadow-md' : ''
      )}
      id="site-header"
    >
      <TopBar />
      
      <div className={cn(
        'container mx-auto px-4 flex justify-between items-center transition-all duration-300',
        isScrolled ? 'py-2' : 'py-3'
      )}>
        <Link to="/" className="flex items-center">
          <span className="text-lg sm:text-xl md:text-2xl font-display font-bold">
            <span className="text-primary">ORACLE</span>
            <span className="text-secondary"> HEALTHCARE</span>
          </span>
        </Link>

        <DesktopNav items={navItems} />

        <div className="hidden lg:flex">
          <Button 
            asChild
            variant="default"
            size="sm"
            className="bg-primary hover:bg-primary/90 text-white rounded-full shadow-md hover:shadow-lg transition-all duration-200"
          >
            <a href="tel:+254745942180" className="flex items-center">
              <Phone size={16} className="mr-2" /> Call Us
            </a>
          </Button>
        </div>

        <button
          onClick={toggleMobileMenu}
          className="lg:hidden p-2 -mr-2 text-gray-600 hover:text-gray-900"
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          <Menu size={24} />
        </button>
      </div>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={() => {
          setIsMobileMenuOpen(false);
          document.body.style.overflow = '';
        }}
        openDropdowns={openDropdowns}
        toggleDropdown={toggleDropdown}
        isDropdownOpen={isDropdownOpen}
        navItems={navItems}
      />
    </header>
  );
};

export default Header;
