import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Settings, ArrowRight, Clock, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const OtherServices = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Other Services"
        subtitle="We have additional services provided, read more or visit us at the clinic"
        backgroundImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Settings className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Additional <span className="gradient-text">Healthcare Services</span></h2>
              <p className="section-description">
                Beyond our core medical services, we offer a range of additional healthcare support services 
                to meet the diverse needs of our patients and ensure comprehensive care.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Extended Hours</h3>
                </div>
                <p className="text-muted-foreground">
                  We understand that healthcare needs don't follow a schedule. Many of our additional 
                  services are available during extended hours for your convenience.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <MapPin className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">On-Site Services</h3>
                </div>
                <p className="text-muted-foreground">
                  Most additional services are available right here at our facility, 
                  providing you with convenient, one-stop healthcare solutions.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Additional Services Available</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  'Medical certificates',
                  'Insurance medical examinations',
                  'Pre-employment medicals',
                  'Travel medicine consultations',
                  'Vaccination and immunization',
                  'Health screening packages',
                  'Occupational health services',
                  'Corporate wellness programs',
                  'Health education and talks',
                  'Medical report preparation',
                  'Prescription refills',
                  'Medical equipment rental',
                  'Home healthcare coordination',
                  'Telemedicine consultations',
                  'Medical record services'
                ].map((service, index) => (
                  <div key={index} className="flex items-center">
                    <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    <span className="text-sm">{service}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center bg-primary/5 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Learn More About Our Services</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Visit us at our clinic or contact us to learn more about our additional services and how we can help you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Visit Our Clinic <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <a href="tel:+254745942180">
                    Call: +254745942180
                  </a>
                </Button>
              </div>
              
              <div className="mt-6 pt-6 border-t border-primary/20">
                <p className="text-sm text-muted-foreground">
                  <strong>Visit us at:</strong><br />
                  Kenya Highlands Sacco Society Building<br />
                  Kenyatta Road Opposite KCB Bank, Kericho<br />
                  Open Monday - Saturday, 08:00 AM - 18:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default OtherServices;