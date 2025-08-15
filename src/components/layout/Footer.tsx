
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin, ArrowRight, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-gradient-to-b from-medical-950 to-medical-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        {/* Top Footer - Contact Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 bg-primary/20 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
          <div className="flex items-start space-x-4">
            <div className="bg-white/10 rounded-full p-3">
              <Phone size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">Call Us</h3>
              <a href="tel:+254745942180" className="text-white/90 hover:text-white transition-colors">+254745942180</a>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="bg-white/10 rounded-full p-3">
              <Mail size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">Email Us</h3>
              <a href="mailto:info@oraclehealthcare.co.ke" className="text-white/90 hover:text-white transition-colors">
                info@oraclehealthcare.co.ke
              </a>
            </div>
          </div>
          
          <div className="flex items-start space-x-4">
            <div className="bg-white/10 rounded-full p-3">
              <Clock size={24} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-1">Working Hours</h3>
              <p className="text-white/90">Mon-Fri: 8:00 AM - 5:00 PM</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: About */}
          <div>
            <h3 className="text-xl font-display font-semibold mb-6 border-b border-white/10 pb-2">
              Oracle Healthcare
            </h3>
            <p className="text-gray-300 mb-6">
              Providing high-quality healthcare for the community. Our dedicated team of professionals is here to help you maintain and improve your health.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="bg-white/10 hover:bg-primary/50 p-2 rounded-full transition-colors">
                <Facebook size={18} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-primary/50 p-2 rounded-full transition-colors">
                <Twitter size={18} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-primary/50 p-2 rounded-full transition-colors">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-white/10 hover:bg-primary/50 p-2 rounded-full transition-colors">
                <Linkedin size={18} />
              </a>
              <a 
                href="https://wa.me/254745942180?text=Hello%20Oracle%20Healthcare,%20I%20would%20like%20to%20inquire%20about"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#25D366] hover:bg-[#20BD5C] p-2 rounded-full transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-[18px] h-[18px]"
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
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-display font-semibold mb-6 border-b border-white/10 pb-2">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Meet Our Doctors', path: '/doctors' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-white flex items-center group"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    <ArrowRight size={14} className="mr-2 transition-transform group-hover:translate-x-1" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-xl font-display font-semibold mb-6 border-b border-white/10 pb-2">Our Services</h3>
            <ul className="space-y-3">
              {[
                { name: 'Primary Care', path: '/services/outpatient' },
                { name: 'Specialized Medicine', path: '/services' },
                { name: 'Pediatric Care', path: '/services#pediatrics' },
                { name: 'Laboratory Services', path: '/services/laboratory' },
                { name: 'Diagnostic Imaging', path: '/services/imaging' },
                { name: 'Health Screening', path: '/services/outpatient#routine-checkups' },
              ].map((service) => (
                <li key={service.name}>
                  <Link
                    to={service.path}
                    className="text-gray-300 hover:text-white flex items-center group"
                    onClick={() => window.scrollTo(0, 0)}
                  >
                    <ArrowRight size={14} className="mr-2 transition-transform group-hover:translate-x-1" />
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-xl font-display font-semibold mb-6 border-b border-white/10 pb-2">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-primary mt-1 flex-shrink-0" />
                <span className="text-gray-300">Oracle Healthcare, Kenya Highlands Sacco Society Building, Kenyatta Road Opposite KCB Bank, Kericho, Kenya</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-primary flex-shrink-0" />
                <a href="tel:+254745942180" className="text-gray-300 hover:text-white">+254745942180</a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-primary flex-shrink-0" />
                <a href="mailto:info@oraclehealthcare.co.ke" className="text-gray-300 hover:text-white">info@oraclehealthcare.co.ke</a>
              </li>
              <li className="flex items-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-[18px] h-[18px] mr-3 text-[#25D366] flex-shrink-0"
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
                <a 
                  href="https://wa.me/254745942180?text=Hello%20Oracle%20Healthcare,%20I%20would%20like%20to%20inquire%20about" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
            <div className="mt-6 bg-white/5 rounded-xl p-4">
              <h4 className="text-sm font-semibold mb-2 uppercase border-b border-white/10 pb-1">Office Hours</h4>
              <p className="text-gray-300 text-sm">Monday to Friday: 8:00 AM - 5:00 PM</p>
              <p className="text-gray-300 text-sm">Saturday: 9:00 AM - 1:00 PM</p>
              <p className="text-gray-300 text-sm">Sunday: Closed</p>
              <p className="text-primary font-semibold mt-2 text-sm">Emergency Services: Available 24/7</p>
            </div>
          </div>
        </div>
        
        {/* Bottom Footer */}
        <div className="mt-16 pt-6 border-t border-white/10 text-center md:flex md:justify-between md:items-center">
          <p className="text-gray-400">© {currentYear} Oracle Healthcare. All rights reserved.</p>
          <div className="mt-4 md:mt-0 space-x-6 text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
