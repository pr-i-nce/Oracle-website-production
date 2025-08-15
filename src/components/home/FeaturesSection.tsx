
import { Heart, ShieldCheck, Clock, Users, Award, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const features = [
  {
    icon: <Heart className="h-10 w-10 text-primary" />,
    title: 'Personalized Care',
    description: "Our approach focuses on individualized treatment plans tailored specifically to each patient's unique health needs and goals."
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-primary" />,
    title: 'Quality Assurance',
    description: 'We maintain the highest standards of medical practice, ensuring that every patient receives top-tier care from our experienced team.'
  },
  {
    icon: <Clock className="h-10 w-10 text-primary" />,
    title: 'Prompt Appointments',
    description: 'We understand the importance of timely care, offering flexible scheduling options and minimizing wait times for our patients.'
  },
  {
    icon: <Users className="h-10 w-10 text-primary" />,
    title: 'Expert Specialists',
    description: 'Our network of board-certified physicians and specialists ensures you have access to comprehensive healthcare services.'
  },
  {
    icon: <Award className="h-10 w-10 text-primary" />,
    title: 'Accredited Facilities',
    description: 'Our state-of-the-art facilities meet the highest standards of medical excellence and patient comfort.'
  },
  {
    icon: <Sparkles className="h-10 w-10 text-primary" />,
    title: 'Modern Technology',
    description: 'We leverage the latest medical technology and innovations to provide accurate diagnoses and effective treatments.'
  }
];

const FeatureCard = ({ feature, index }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100 hover:border-primary/20 group"
    >
      <div className="rounded-full bg-primary/10 p-3 inline-flex mb-5 group-hover:bg-primary/20 transition-colors">
        {feature.icon}
      </div>
      <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
      <p className="text-muted-foreground">{feature.description}</p>
    </div>
  );
};

const FeaturesSection = () => {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1.5 bg-primary/10 text-primary text-xs font-semibold uppercase rounded-full mb-4">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
            Why Choose <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Oracle Healthcare</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl mx-auto">
            We are committed to providing exceptional healthcare with a patient-centered approach, combining medical expertise with compassionate service.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={index} feature={feature} index={index} />
          ))}
        </div>
        
        {/* Key metrics */}
        <div className="mt-20 bg-primary/5 rounded-2xl p-10 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/3 h-full opacity-10">
            <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
              <path fill="currentColor" d="M50.2,-59.9C62.9,-45.9,69.2,-27.7,72,-8.7C74.7,10.4,74,30.3,64,42.5C54,54.8,34.8,59.4,15.2,65.7C-4.3,72,-24.2,80,-40.2,74.9C-56.2,69.9,-68.3,51.8,-74.3,32.3C-80.3,12.9,-80.2,-7.8,-73.2,-25.3C-66.1,-42.9,-52.2,-57.2,-36.7,-69.2C-21.2,-81.2,-4.2,-90.8,11.5,-89.3C27.3,-87.7,37.4,-74,50.2,-59.9Z" transform="translate(100 100)" />
            </svg>
          </div>
          
          <div className="relative z-10">
            <h3 className="text-2xl md:text-3xl font-display font-bold mb-10 text-center">
              Our Commitment to Excellence
            </h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">98%</div>
                <p className="text-gray-700">Patient Satisfaction</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">25+</div>
                <p className="text-gray-700">Years of Service</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">50+</div>
                <p className="text-gray-700">Specialist Doctors</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">24/7</div>
                <p className="text-gray-700">Emergency Care</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
