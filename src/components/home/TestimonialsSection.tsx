
import { useState, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const testimonials = [
  {
    id: 1,
    name: 'Jennifer Miller',
    role: 'Satisfied Patient',
    quote: 'The care I received at Oracle Healthcare was truly exceptional. The doctors took the time to listen to my concerns and provided thoughtful, comprehensive treatment. I felt valued as a patient and would recommend them to anyone seeking quality healthcare.',
    rating: 5,
    image: '/Oracle/Oracle-10.jpg'
  },
  {
    id: 2,
    name: 'Robert Thompson',
    role: 'Long-term Patient',
    quote: "I've been a patient at Oracle Healthcare for over five years, and the quality of care has always been outstanding. The staff is friendly and professional, and the facility is modern and clean. I appreciate their commitment to patient satisfaction and follow-up care.",
    rating: 5,
    image: '/Oracle/Oracle-11.jpg'
  },
  {
    id: 3,
    name: 'Maria Gonzalez',
    role: 'First-time Patient',
    quote: "As someone who was anxious about medical appointments, the team at Oracle Healthcare made me feel comfortable and well-cared for. They explained everything clearly and were patient with all my questions. I'm grateful for their compassionate approach to healthcare.",
    rating: 5,
    image: '/Oracle/Oracle-12.jpg'
  },
  {
    id: 4,
    name: 'Ahmed Hassan',
    role: 'Emergency Patient',
    quote: "When I needed urgent medical care, the emergency team at Oracle Healthcare responded with incredible speed and professionalism. Their quick action and expertise made a difficult situation much easier to handle. I'm thankful for their dedication to patient care.",
    rating: 5,
    image: '/Oracle/Oracle-13.jpg'
  },
];

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  
  const nextTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  }, []);
  
  const prevTestimonial = useCallback(() => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Handle autoplay
  useEffect(() => {
    let interval: number;
    
    if (autoplay) {
      interval = window.setInterval(nextTestimonial, 6000);
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [autoplay, nextTestimonial]);
  
  // Pause autoplay when hovering
  const handleMouseEnter = () => setAutoplay(false);
  const handleMouseLeave = () => setAutoplay(true);
  
  // Handle touch events for swiping
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };
  
  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 100) {
      nextTestimonial();
    }
    
    if (touchStart - touchEnd < -100) {
      prevTestimonial();
    }
  };

  return (
    <section 
      className="section-padding bg-gradient-to-b from-teal-50 to-white overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our <span className="gradient-text">Patients Say</span></h2>
          <p className="section-description">
            Read testimonials from patients who have experienced our commitment to exceptional healthcare and personalized service.
          </p>
        </div>
        
        <div 
          className="relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out will-change-transform" 
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm md:flex gap-8 items-center">
                    <div className="mb-6 md:mb-0 md:w-1/3 flex flex-col items-center">
                      <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden mb-4">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name} 
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      </div>
                      <div className="flex mb-2">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          <Star key={i} size={18} className="fill-yellow-400 text-yellow-400 mr-1" />
                        ))}
                      </div>
                      <div className="font-medium text-lg text-center">{testimonial.name}</div>
                      <div className="text-primary text-sm text-center">{testimonial.role}</div>
                    </div>
                    <div className="md:w-2/3 relative">
                      <Quote size={36} className="absolute -top-2 -left-2 text-primary/10 rotate-180" />
                      <blockquote className="text-lg italic mb-6 text-gray-700 relative z-10 pl-4">
                        "{testimonial.quote}"
                      </blockquote>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <Button 
            onClick={prevTestimonial}
            variant="outline"
            size="icon"
            className="absolute top-1/2 -left-2 md:left-4 transform -translate-y-1/2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors z-10"
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={24} />
          </Button>
          
          <Button 
            onClick={nextTestimonial}
            variant="outline"
            size="icon"
            className="absolute top-1/2 -right-2 md:right-4 transform -translate-y-1/2 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors z-10"
            aria-label="Next testimonial"
          >
            <ChevronRight size={24} />
          </Button>
        </div>
        
        <div className="flex justify-center mt-8">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={cn(
                "mx-1 h-3 rounded-full transition-all duration-300",
                index === currentIndex 
                  ? "w-8 bg-primary" 
                  : "w-3 bg-gray-300 hover:bg-gray-400"
              )}
              aria-label={`Go to testimonial ${index + 1}`}
            ></button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
