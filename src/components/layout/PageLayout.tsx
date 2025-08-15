
import { ReactNode, useEffect } from 'react';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from '@/components/common/WhatsAppButton';
import { useIsMobile } from '@/hooks/use-mobile';

interface PageLayoutProps {
  children: ReactNode;
}

const PageLayout = ({ children }: PageLayoutProps) => {
  const isMobile = useIsMobile();

  useEffect(() => {
    // Add preloading for critical resources
    const preloadLinks = [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      { rel: 'dns-prefetch', href: 'https://images.unsplash.com' },
    ];

    // Add each preload link to the document head
    preloadLinks.forEach(link => {
      const linkElement = document.createElement('link');
      Object.keys(link).forEach(attr => {
        linkElement.setAttribute(attr, link[attr]);
      });
      document.head.appendChild(linkElement);
    });

    // Add IntersectionObserver for lazy loading
    if ('IntersectionObserver' in window) {
      const lazyImageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const lazyImage = entry.target as HTMLImageElement;
            if (lazyImage.dataset.src) {
              lazyImage.src = lazyImage.dataset.src;
              lazyImage.removeAttribute('data-src');
              lazyImageObserver.unobserve(lazyImage);
            }
          }
        });
      });

      // Observe all images with data-src attribute
      document.querySelectorAll('img[data-src]').forEach(img => {
        lazyImageObserver.observe(img);
      });
    }

    // Scroll to top on page load with a slight delay to ensure header is fully loaded
    const scrollToTopWithOffset = () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    };
    
    // Add a small delay to ensure the DOM is ready
    setTimeout(scrollToTopWithOffset, 100);

    return () => {
      // Cleanup observers
      document.querySelectorAll('img[data-src]').forEach(img => {
        delete (img as HTMLImageElement).dataset.src;
      });
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      
      {/* Only show WhatsApp button on desktop */}
      {!isMobile && (
        <div className="fixed bottom-4 md:bottom-8 right-4 md:right-8 z-50">
          <WhatsAppButton 
            phoneNumber="254784531098"
            size="lg"
            withLabel={false}
            className="shadow-lg hover:shadow-xl transition-shadow"
          />
        </div>
      )}
    </div>
  );
};

export default PageLayout;
