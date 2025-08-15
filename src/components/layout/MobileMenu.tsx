
import { Link, useLocation } from 'react-router-dom';
import { X, ChevronDown, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { NavItem } from './navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  openDropdowns: Record<string, boolean>;
  toggleDropdown: (name: string) => void;
  isDropdownOpen: (name: string) => boolean;
  navItems: NavItem[];
}

const MobileMenu = ({
  isOpen,
  onClose,
  openDropdowns,
  toggleDropdown,
  isDropdownOpen,
  navItems
}: MobileMenuProps) => {
  const location = useLocation();

  return (
    <div 
      className={cn(
        "fixed inset-0 bg-white z-50 transition-transform duration-300",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}
    >
      <div className="container mx-auto px-4 py-4 h-full overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <Link to="/" className="flex items-center" onClick={onClose}>
            <span className="text-xl font-display font-bold">
              <span className="text-primary">ORACLE</span>
              <span className="text-secondary"> SPECIALIST HOSPITAL</span>
            </span>
          </Link>
          
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-foreground hover:bg-gray-100"
            aria-label="Close menu"
          >
            <X size={24} />
          </Button>
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => (
            <div key={item.name} className="border-b border-gray-100 last:border-0">
              {item.dropdown ? (
                <div>
                  <button
                    onClick={() => toggleDropdown(item.name)}
                    className={cn(
                      "flex items-center justify-between w-full py-3 px-2 font-medium",
                      location.pathname.startsWith(item.path)
                        ? "text-primary" 
                        : "text-foreground hover:text-primary"
                    )}
                  >
                    <span>{item.name}</span>
                    <ChevronDown 
                      size={18} 
                      className={cn(
                        "transition-transform duration-200",
                        isDropdownOpen(item.name) ? "rotate-180" : ""
                      )} 
                    />
                  </button>
                  
                  <div 
                    className={cn(
                      "overflow-hidden transition-all duration-200",
                      isDropdownOpen(item.name) ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
                    )}
                  >
                    <div className="pl-4 pb-2 space-y-1">
                      {item.dropdown.map((dropdownItem) => (
                        <div key={dropdownItem.name}>
                          {dropdownItem.dropdown ? (
                            <div>
                              <button
                                onClick={() => toggleDropdown(dropdownItem.name)}
                                className={cn(
                                  "flex items-center justify-between w-full py-2 px-2",
                                  location.pathname.startsWith(dropdownItem.path)
                                    ? "text-primary font-medium" 
                                    : "text-gray-600 hover:text-primary"
                                )}
                              >
                                <span>{dropdownItem.name}</span>
                                <ChevronDown 
                                  size={16} 
                                  className={cn(
                                    "transition-transform duration-200",
                                    isDropdownOpen(dropdownItem.name) ? "rotate-180" : ""
                                  )} 
                                />
                              </button>
                              
                              <div 
                                className={cn(
                                  "overflow-hidden transition-all duration-200",
                                  isDropdownOpen(dropdownItem.name) ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                                )}
                              >
                                <div className="pl-4">
                                  {dropdownItem.dropdown.map((subItem) => (
                                    <Link
                                      key={subItem.name}
                                      to={subItem.path}
                                      className={cn(
                                        "block py-2 px-2 text-sm",
                                        location.pathname === subItem.path
                                          ? "text-primary font-medium" 
                                          : "text-gray-600 hover:text-primary"
                                      )}
                                      onClick={onClose}
                                    >
                                      {subItem.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <Link
                              to={dropdownItem.path}
                              className={cn(
                                "block py-2 px-2",
                                location.pathname === dropdownItem.path
                                  ? "text-primary font-medium" 
                                  : "text-gray-600 hover:text-primary"
                              )}
                              onClick={onClose}
                            >
                              {dropdownItem.name}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  to={item.path}
                  className={cn(
                    "block py-3 px-2 font-medium",
                    location.pathname === item.path 
                      ? "text-primary" 
                      : "text-foreground hover:text-primary"
                  )}
                  onClick={onClose}
                >
                  {item.name}
                </Link>
              )}
            </div>
          ))}
        </nav>
        
        <div className="mt-8 pt-6 border-t border-gray-100">
          <Button asChild className="w-full bg-primary hover:bg-primary/90 text-white rounded-full shadow-md">
            <a href="tel:+254759440182" className="flex items-center justify-center py-3">
              <Phone size={16} className="mr-2" /> Emergency Call
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;

