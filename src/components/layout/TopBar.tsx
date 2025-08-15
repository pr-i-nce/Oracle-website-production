
import { Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';

const TopBar = () => {
  return (
    <div className="bg-primary text-white py-2 px-4 text-xs sm:text-sm">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-2 sm:gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 lg:gap-6">
          <div className="flex items-center whitespace-nowrap">
            <Phone size={14} className="mr-1 sm:mr-2 text-white/80 flex-shrink-0" />
            <a href="tel:+254745942180" className="hover:text-white/80 transition-colors">+254745942180</a>
          </div>
          <div className="flex items-center whitespace-nowrap">
            <Mail size={14} className="mr-1 sm:mr-2 text-white/80 flex-shrink-0" />
            <a href="mailto:info@oraclehealthcare.co.ke" className="hover:text-white/80 transition-colors text-center sm:text-left">
              info@oraclehealthcare.co.ke
            </a>
          </div>
          <div className="text-white/90 text-xs whitespace-nowrap">
            Open Monday - Saturday 08:00 AM - 18:00 PM
          </div>
        </div>
      </div>
    </div>
  );
};

export default TopBar;
