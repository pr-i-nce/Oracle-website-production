
import { ArrowRight, Heart, Brain, Stethoscope, FlaskRound } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const services = [
  {
    id: 'primary-care',
    icon: <Heart className="h-6 w-6 text-primary" />,
    title: 'Primary Care',
    description: 'Comprehensive healthcare services for patients of all ages, focusing on preventive care, routine check-ups, and management of chronic conditions.',
    image: '/Oracle/Oracle-5.jpg',
    link: '/services/outpatient#primary-care'
  },
  {
    id: 'specialized-medicine',
    icon: <Brain className="h-6 w-6 text-primary" />,
    title: 'Specialized Medicine',
    description: 'Expert care in various medical specialties including cardiology, dermatology, orthopedics, and more for targeted treatment of specific conditions.',
    image: '/Oracle/Oracle-6.jpg',
    link: '/services#specialized-medicine'
  },
  {
    id: 'pediatrics',
    icon: <Stethoscope className="h-6 w-6 text-primary" />,
    title: 'Pediatric Care',
    description: 'Child-focused health services providing growth and development monitoring, vaccinations, and treatment for childhood illnesses and conditions.',
    image: '/Oracle/Oracle-7.jpg',
    link: '/services#pediatrics'
  },
  {
    id: 'diagnostics',
    icon: <FlaskRound className="h-6 w-6 text-primary" />,
    title: 'Diagnostic Services',
    description: 'State-of-the-art diagnostic testing including laboratory services, imaging, and various screening procedures to accurately identify health issues.',
    image: '/Oracle/Oracle-8.jpg',
    link: '/services/laboratory'
  }
];

const additionalServices = [
  {
    title: 'Maternity Care',
    link: '/services/maternity',
  },
  {
    title: 'Surgical Services',
    link: '/services/general-surgery',
  },
  {
    title: 'Renal Care',
    link: '/services/renal-dialysis',
  },
  {
    title: 'Orthopedics',
    link: '/services/orthopedic',
  },
  {
    title: 'Radiology',
    link: '/services/imaging',
  },
  {
    title: 'Physiotherapy',
    link: '/services/physiotherapy',
  }
];

const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Our <span className="gradient-text">Services</span></h2>
          <p className="section-description">
            Discover the comprehensive range of medical services we offer to address your healthcare needs with expertise and compassion.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div 
              key={service.id}
              className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-5 flex flex-col flex-grow">
                <div className="flex items-center mb-3">
                  <div className="bg-primary/10 rounded-full p-2 mr-3">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                </div>
                <p className="text-muted-foreground mb-4 text-sm flex-grow">{service.description}</p>
                <Link 
                  to={service.link}
                  onClick={() => window.scrollTo(0, 0)}
                  className="inline-flex items-center text-primary font-medium hover:underline"
                >
                  Learn More <ArrowRight size={16} className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-10 bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-semibold mb-4 text-center">Additional Specialized Services</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {additionalServices.map((service, index) => (
              <Link 
                key={index} 
                to={service.link} 
                onClick={() => window.scrollTo(0, 0)}
                className="bg-gray-50 hover:bg-primary/5 border border-gray-100 rounded-lg p-4 text-center transition-colors duration-300"
              >
                <span className="font-medium">{service.title}</span>
              </Link>
            ))}
          </div>
        </div>
        
        <div className="text-center mt-10">
          <Button 
            asChild 
            size="lg" 
            className="rounded-full font-medium shadow-md hover:shadow-lg transition-all"
            onClick={() => window.scrollTo(0, 0)}
          >
            <Link to="/services">
              View All Services <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
