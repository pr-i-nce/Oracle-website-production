
import { Link } from 'react-router-dom';
import { ChevronDown, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NavItem } from './navigation';
import { useLocation } from 'react-router-dom';
import { useState, useCallback, memo, useRef, useEffect } from 'react';

interface DesktopNavProps {
  items: NavItem[];
}

const DesktopNav = memo(({ items }: DesktopNavProps) => {
  const location = useLocation();
  const [hoveredItems, setHoveredItems] = useState<string[]>([]);
  const [subMenuPosition, setSubMenuPosition] = useState<Record<string, { left: number, top: number }>>({});
  const menuRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const isActive = useCallback((path: string) => {
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  }, [location.pathname]);

  const handleMouseEnter = useCallback((name: string) => {
    setHoveredItems(prev => [...prev, name]);
  }, []);

  const handleMouseLeave = useCallback((name: string) => {
    setHoveredItems(prev => prev.filter(item => item !== name));
  }, []);

  const isItemHovered = useCallback((name: string) => {
    return hoveredItems.includes(name);
  }, [hoveredItems]);

  // Calculate submenu position when parent menu item is hovered
  useEffect(() => {
    hoveredItems.forEach(itemName => {
      if (menuRefs.current[itemName]) {
        const rect = menuRefs.current[itemName]?.getBoundingClientRect();
        if (rect) {
          setSubMenuPosition(prev => ({
            ...prev,
            [itemName]: {
              left: rect.right,
              top: rect.top
            }
          }));
        }
      }
    });
  }, [hoveredItems]);

  return (
    <nav className="hidden lg:flex items-center space-x-1">
      {items.map((item) => (
        <div 
          key={item.name}
          className="relative"
          onMouseEnter={() => handleMouseEnter(item.name)}
          onMouseLeave={() => handleMouseLeave(item.name)}
          ref={el => menuRefs.current[item.name] = el}
        >
          {item.dropdown ? (
            <div>
              <button 
                className={cn(
                  "flex items-center py-2 px-3 rounded-md transition-colors text-sm font-medium whitespace-nowrap",
                  isActive(item.path)
                    ? "text-primary bg-primary/10" 
                    : "text-foreground hover:text-primary hover:bg-gray-100"
                )}
              >
                {item.name}
                <ChevronDown size={16} className="ml-1" />
              </button>
              
              {isItemHovered(item.name) && (
                <div 
                  className="absolute top-full left-0 mt-1 bg-white rounded-md shadow-lg z-50 min-w-[240px]"
                >
                  <div className="py-2">
                    {item.dropdown.map((dropdownItem) => (
                      <div 
                        key={dropdownItem.name}
                        className="relative"
                        onMouseEnter={() => handleMouseEnter(dropdownItem.name)}
                        onMouseLeave={() => handleMouseLeave(dropdownItem.name)}
                        ref={el => menuRefs.current[dropdownItem.name] = el}
                      >
                        {dropdownItem.dropdown ? (
                          <div 
                            className={cn(
                              "flex justify-between items-center px-4 py-2 text-sm transition-colors whitespace-nowrap cursor-pointer",
                              isActive(dropdownItem.path)
                                ? "bg-primary/10 text-primary font-medium" 
                                : "text-gray-700 hover:bg-primary/10 hover:text-primary"
                            )}
                          >
                            {dropdownItem.name}
                            <ChevronRight size={14} className="ml-1" />
                            
                            {isItemHovered(dropdownItem.name) && (
                              <div 
                                className="absolute left-full top-0 bg-white rounded-md shadow-lg z-[60] min-w-[240px]"
                                style={{
                                  left: '100%',
                                  marginLeft: '1px',
                                  top: '0',
                                }}
                              >
                                <div className="py-2">
                                  {dropdownItem.dropdown.map(subItem => (
                                    <Link
                                      key={subItem.name}
                                      to={subItem.path}
                                      className={cn(
                                        "block px-4 py-2 text-sm transition-colors whitespace-nowrap",
                                        isActive(subItem.path)
                                          ? "bg-primary/10 text-primary font-medium" 
                                          : "text-gray-700 hover:bg-primary/10 hover:text-primary"
                                      )}
                                      onClick={() => window.scrollTo(0, 0)}
                                    >
                                      {subItem.name}
                                    </Link>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        ) : (
                          <Link
                            to={dropdownItem.path}
                            className={cn(
                              "block px-4 py-2 text-sm transition-colors whitespace-nowrap",
                              isActive(dropdownItem.path)
                                ? "bg-primary/10 text-primary font-medium" 
                                : "text-gray-700 hover:bg-primary/10 hover:text-primary"
                            )}
                            onClick={() => window.scrollTo(0, 0)}
                          >
                            {dropdownItem.name}
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link 
              to={item.path}
              className={cn(
                "py-2 px-3 rounded-md transition-colors text-sm font-medium whitespace-nowrap",
                isActive(item.path) 
                  ? "text-primary bg-primary/10" 
                  : "text-foreground hover:text-primary hover:bg-gray-100"
              )}
              onClick={() => window.scrollTo(0, 0)}
            >
              {item.name}
            </Link>
          )}
        </div>
      ))}
    </nav>
  );
});

DesktopNav.displayName = "DesktopNav";
export default DesktopNav;
