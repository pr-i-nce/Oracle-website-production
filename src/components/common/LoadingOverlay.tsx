
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';
import { Loader } from 'lucide-react';

const LoadingOverlay = () => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timeout = setTimeout(() => {
      // Add small delay before hiding the overlay
      setIsVisible(false);
    }, 2500);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex flex-col items-center justify-center bg-white transition-all duration-700",
        isVisible ? "opacity-100" : "opacity-0 pointer-events-none"
      )}
    >
      <div className="flex flex-col items-center">
        <div className="flex justify-center mb-6">
          <span className="text-3xl md:text-4xl font-display font-bold">
            <span className="text-primary">ORACLE</span>
            <span className="text-secondary"> HEALTHCARE</span>
          </span>
        </div>
        
        <div className="relative">
          <Loader className="w-10 h-10 text-secondary animate-spin" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-2 h-2 bg-primary rounded-full"></div>
          </div>
        </div>
        
        <div className="mt-4 text-sm text-gray-500 font-medium animate-pulse">
          Loading...
        </div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
