
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  backgroundImage?: string;
  children?: ReactNode;
  className?: string;
}

const PageBanner = ({
  title,
  subtitle,
  backgroundImage,
  children,
  className,
}: PageBannerProps) => {
  return (
    <section className={cn("relative pt-32 pb-20 md:pt-40 md:pb-28", className)}>
      {backgroundImage && (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-medical-900/80 to-medical-900/90 z-10"></div>
          <img
            src={backgroundImage}
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
      )}
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className={cn(
            "text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4",
            backgroundImage ? "text-white" : "text-foreground"
          )}>
            {title}
          </h1>
          
          {subtitle && (
            <p className={cn(
              "text-lg md:text-xl lg:text-2xl",
              backgroundImage ? "text-white/80" : "text-muted-foreground"
            )}>
              {subtitle}
            </p>
          )}
          
          {children && (
            <div className="mt-8">
              {children}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default PageBanner;
