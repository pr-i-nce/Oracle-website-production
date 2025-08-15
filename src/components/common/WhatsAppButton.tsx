
import React from 'react';
import { cn } from '@/lib/utils';

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  withLabel?: boolean;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  phoneNumber,
  message = "Hello Oracle Healthcare, I would like to inquire about",
  className = "",
  size = "md",
  withLabel = true
}) => {
  const formattedPhone = phoneNumber.replace(/\D/g, '');
  const whatsappUrl = `https://wa.me/${formattedPhone}?text=${encodeURIComponent(message)}`;
  
  const sizeMap = {
    sm: {
      button: "w-10 h-10",
      icon: "w-5 h-5"
    },
    md: {
      button: "w-12 h-12",
      icon: "w-6 h-6"
    },
    lg: {
      button: "w-14 h-14 md:w-16 md:h-16",
      icon: "w-7 h-7 md:w-8 md:h-8"
    }
  };
  
  return (
    <div className={cn("flex items-center", className)}>
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          sizeMap[size].button,
          "flex items-center justify-center bg-[#25D366] rounded-full transform hover:scale-110 transition-all duration-300",
          "hover:shadow-lg active:scale-95",
          "focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
        )}
        aria-label="Chat on WhatsApp"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="white"
          className={cn(sizeMap[size].icon, "transition-transform")}
        >
          <path
            fillRule="evenodd"
            d="M21.1112,2.8956a11.9362,11.9362,0,0,0-20.1,11.36L.0056,23.9956l9.8766-2.59a11.89,11.89,0,0,0,5.6972,1.4493h.0049a12.0046,12.0046,0,0,0,5.5319-22.0493ZM12.58,21.9056h-.0039a9.8975,9.8975,0,0,1-5.0415-1.3824l-.36-.2139-3.7344.9795.9971-3.6408-.2354-.3745a9.8458,9.8458,0,1,1,8.3781,4.6321Z"
          />
          <path
            fillRule="evenodd"
            d="M18.3963,14.4766c-.3745-.1875-2.2167-1.0928-2.5599-1.2178s-.5932-.1875-.8427.1875-1.6915,1.4926-1.9971,1.7286-.5932.2813-1.1041.0938a6.5925,6.5925,0,0,1-2.0093-1.2319,7.73,7.73,0,0,1-1.39-1.7286c-.1464-.2497-.0157-.385.1094-.509.1094-.1094.2432-.2847.3651-.4272a1.6487,1.6487,0,0,0,.2432-.4077.445.445,0,0,0-.02-.4272c-.0615-.1245-.8427-2.0313-1.1563-2.7809-.3042-.7308-.6133-.6316-.8427-.6428-.2183-.0112-.4688-.0134-.7183-.0134a1.3721,1.3721,0,0,0-.9961.4639,4.1724,4.1724,0,0,0-1.3029,3.0944,7.2482,7.2482,0,0,0,1.5308,3.8737,16.1926,16.1926,0,0,0,6.2088,5.5626,20.845,20.845,0,0,0,2.0715.7651,4.9818,4.9818,0,0,0,2.2863.1425c.698-.1045,2.2167-.9062,2.5309-1.78s.3125-1.6241.2188-1.78-.3646-.2524-.7391-.44Z"
          />
        </svg>
      </a>
      
      {withLabel && (
        <div className="ml-3 hidden md:block">
          <span className="block text-xs text-gray-500">Contact us on</span>
          <a 
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-gray-800 hover:text-[#25D366] transition-colors"
          >
            WhatsApp
          </a>
        </div>
      )}
    </div>
  );
};

export default WhatsAppButton;
