
import { Phone, Clock, AlertTriangle, BadgeAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const EmergencySection = () => {
  return (
    <section className="py-12 md:py-16 relative">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-medical-600 to-teal-600 opacity-95"></div>
      
      {/* Emergency pattern (for visual interest) */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="emergency-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M20 0L20 40M0 20L40 20" stroke="#ffffff" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#emergency-pattern)" />
        </svg>
      </div>
      
      <div className="container mx-auto px-4 relative z-10 text-white">
        <div className="flex flex-col sm:flex-row items-center justify-center mb-8 md:mb-10">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mb-4 sm:mb-0 sm:mr-4">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-center sm:text-left">
            24/7 Emergency Care Services
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <div className="space-y-6">
            <p className="text-white/90 text-base md:text-lg">
              Our emergency department is staffed around the clock with experienced medical professionals ready to 
              provide immediate care when you need it most. We understand that emergencies can happen at any time, 
              which is why our team is always prepared to respond quickly and effectively.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 md:p-5 border border-white/10">
                <BadgeAlert className="h-6 md:h-7 w-6 md:w-7 text-white mb-3" />
                <h3 className="text-lg md:text-xl font-semibold mb-2">Rapid Response</h3>
                <p className="text-white/80 text-sm">Immediate medical attention from our expert team</p>
              </div>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 md:p-5 border border-white/10">
                <Clock className="h-6 md:h-7 w-6 md:w-7 text-white mb-3" />
                <h3 className="text-lg md:text-xl font-semibold mb-2">Always Open</h3>
                <p className="text-white/80 text-sm">24/7 availability including holidays</p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center pt-4 space-y-4 sm:space-y-0 sm:space-x-6">
              <Button asChild size="lg" variant="secondary" className="rounded-full shadow-lg w-full sm:w-auto">
                <a href="tel:+254759440182" className="flex items-center justify-center">
                  <Phone className="mr-2 h-5 w-5" />
                  Emergency: 0759 440182
                </a>
              </Button>
              
              <Button asChild variant="outline" className="rounded-full border-white text-white hover:bg-white/20 w-full sm:w-auto">
                <Link to="/services#emergency" onClick={() => window.scrollTo(0, 0)}>
                  Learn More
                </Link>
              </Button>
            </div>
          </div>
          
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 md:p-6 border border-white/20 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-white/20 pb-4 mb-6 space-y-2 sm:space-y-0">
              <h3 className="text-xl md:text-2xl font-semibold">Emergency Services</h3>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium">Available Now</span>
              </div>
            </div>
            
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="bg-white/20 rounded-full p-1.5 mt-0.5 mr-3 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Critical Care</h4>
                  <p className="text-white/80 text-sm">Advanced life support and critical care facilities</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-white/20 rounded-full p-1.5 mt-0.5 mr-3 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Trauma Care</h4>
                  <p className="text-white/80 text-sm">Specialized care for serious injuries</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-white/20 rounded-full p-1.5 mt-0.5 mr-3 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Cardiac Emergencies</h4>
                  <p className="text-white/80 text-sm">Rapid response for heart-related emergencies</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-white/20 rounded-full p-1.5 mt-0.5 mr-3 flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <div>
                  <h4 className="font-medium mb-1">Acute Care</h4>
                  <p className="text-white/80 text-sm">Expert treatment for sudden, severe illnesses</p>
                </div>
              </li>
            </ul>
            
            <div className="mt-6 pt-4 border-t border-white/20">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm">Emergency Hotline</p>
                  <a href="tel:+254759440182" className="text-lg md:text-xl font-bold hover:text-white/80 transition-colors break-all">
                    0759 440182
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencySection;
