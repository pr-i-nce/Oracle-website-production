
import { useEffect, useState } from "react";
import PageLayout from "@/components/layout/PageLayout";
import HeroSection from "@/components/home/HeroSection";
import FeaturesSection from "@/components/home/FeaturesSection";
import ServicesSection from "@/components/home/ServicesSection";
import DepartmentsSection from "@/components/home/DepartmentsSection";
import DoctorsSection from "@/components/home/DoctorsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import EmergencySection from "@/components/home/EmergencySection";
import InsurancePartnersSection from "@/components/home/InsurancePartnersSection";
import TeleconsultSection from "@/components/home/TeleconsultSection";
import CallToAction from "@/components/home/CallToAction";
import { useIsMobile } from "@/hooks/use-mobile";

const Index = () => {
  const isMobile = useIsMobile();
  const [contentReady, setContentReady] = useState(false);

  useEffect(() => {
    // Mark content as ready once component mounts
    setContentReady(true);
    
    // Enhanced lazy loading with priority
    const lazyLoadSections = () => {
      const options = {
        root: null,
        rootMargin: '100px',
        threshold: 0.1
      };

      const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
            entry.target.classList.remove('opacity-0');
            sectionObserver.unobserve(entry.target);
          }
        });
      }, options);

      document.querySelectorAll('section').forEach(section => {
        if (!section.classList.contains('hero-section')) {
          section.classList.add('opacity-0');
          sectionObserver.observe(section);
        }
      });

      return () => sectionObserver.disconnect();
    };

    // Delay the animation slightly to ensure it runs after the loader
    setTimeout(() => {
      lazyLoadSections();
    }, 300);
  }, []);

  return (
    <PageLayout>
      <div className={`space-y-8 md:space-y-12 overflow-hidden transition-opacity duration-500 ${contentReady ? 'opacity-100' : 'opacity-0'}`}>
        <HeroSection />
        <FeaturesSection />
        <ServicesSection />
        <DepartmentsSection />
        <EmergencySection />
        <DoctorsSection />
        <TeleconsultSection />
        <TestimonialsSection />
        <InsurancePartnersSection />
        <CallToAction />
      </div>
    </PageLayout>
  );
};

export default Index;
