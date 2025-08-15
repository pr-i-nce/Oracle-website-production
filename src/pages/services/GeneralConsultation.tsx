import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Stethoscope, ArrowRight, Heart, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const GeneralConsultation = () => {
  return (
    <PageLayout>
      <PageBanner
        title="General Consultation"
        subtitle="Our well trained and qualified general practitioners"
        backgroundImage="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Stethoscope className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Comprehensive <span className="gradient-text">General Practice</span></h2>
              <p className="section-description">
                Our experienced general practitioners provide comprehensive primary healthcare services, 
                serving as your first point of contact for all medical needs and ongoing health management.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Heart className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Holistic Care</h3>
                </div>
                <p className="text-muted-foreground">
                  We provide comprehensive healthcare focusing on prevention, early detection, 
                  and management of various health conditions across all age groups.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">Family Medicine</h3>
                </div>
                <p className="text-muted-foreground">
                  Our general practitioners are trained to care for patients of all ages, 
                  providing continuous, coordinated care for you and your entire family.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">General Practice Services</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  'Routine health check-ups',
                  'Acute illness management',
                  'Chronic disease monitoring',
                  'Preventive healthcare',
                  'Health screening',
                  'Vaccination services',
                  'Medical certificates',
                  'Prescription management',
                  'Health counseling',
                  'Referral coordination',
                  'Travel medicine',
                  'Occupational health'
                ].map((service, index) => (
                  <div key={index} className="flex items-center">
                    <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    <span className="text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center bg-primary/5 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Book Your Consultation</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Schedule an appointment with our general practitioners for comprehensive healthcare.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Book Appointment <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <a href="tel:+254745942180">
                    Call: +254745942180
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default GeneralConsultation;