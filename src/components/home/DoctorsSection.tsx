
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const featuredDoctors = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    specialty: 'Family Medicine',
    image: '/Oracle/Oracle-2.jpg',
  },
  {
    id: 2,
    name: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    image: '/Oracle/Oracle-3.jpg',
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    specialty: 'Pediatrics',
    image: '/Oracle/Oracle-4.jpg',
  },
];

const DoctorsSection = () => {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Meet Our <span className="gradient-text">Doctors</span></h2>
          <p className="section-description">
            Our team of highly qualified healthcare professionals is dedicated to providing exceptional care and improving your quality of life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDoctors.map((doctor) => (
            <div 
              key={doctor.id} 
              className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover-scale"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img 
                  src={doctor.image} 
                  alt={doctor.name} 
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-5 bg-gradient-to-t from-medical-800/10 to-transparent">
                <h3 className="text-xl font-semibold mb-1">{doctor.name}</h3>
                <p className="text-primary font-medium">{doctor.specialty}</p>
                <Link 
                  to={`/doctors#doctor-${doctor.id}`}
                  className="mt-3 inline-flex items-center text-sm text-primary/80 hover:text-primary font-medium"
                >
                  View Profile <ArrowRight size={14} className="ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-12">
          <Button asChild size="lg" className="rounded-full font-medium">
            <Link to="/doctors">
              View All Doctors <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default DoctorsSection;
