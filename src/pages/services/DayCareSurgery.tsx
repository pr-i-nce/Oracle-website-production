import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Scissors, ArrowRight, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const DayCareSurgery = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Day Care Surgical Services"
        subtitle="We provide advanced surgical services (minor and major procedures)"
        backgroundImage="https://images.unsplash.com/photo-1551190822-a9333d879b1f?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Scissors className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Advanced <span className="gradient-text">Day Care Surgery</span></h2>
              <p className="section-description">
                Our day care surgical unit provides comprehensive surgical services with same-day discharge, 
                combining safety, efficiency, and patient comfort for optimal outcomes.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Same-Day Procedures</h3>
                </div>
                <p className="text-muted-foreground">
                  Most procedures are completed on the same day, allowing you to return home 
                  within hours while ensuring complete safety and proper recovery monitoring.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">Expert Surgical Team</h3>
                </div>
                <p className="text-muted-foreground">
                  Our qualified surgeons and anesthesiologists provide safe, effective surgical care 
                  using the latest techniques and equipment for optimal patient outcomes.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Surgical Procedures Available</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-primary">Minor Procedures</h4>
                  <ul className="space-y-2">
                    {[
                      'Skin lesion removal',
                      'Cyst excision',
                      'Lipoma removal',
                      'Wound repair and suturing',
                      'Biopsy procedures',
                      'Circumcision',
                      'Hemorrhoidectomy'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center">
                        <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-secondary">Major Day Surgery</h4>
                  <ul className="space-y-2">
                    {[
                      'Hernia repair',
                      'Gallbladder surgery (Laparoscopic)',
                      'Appendectomy',
                      'Arthroscopic procedures',
                      'Endoscopic surgery',
                      'Varicose vein treatment',
                      'Thyroid surgery'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center">
                        <ArrowRight className="w-4 h-4 text-secondary mr-2 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="text-center bg-primary/5 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Schedule Your Surgery</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Consult with our surgical team to discuss your procedure and recovery plan.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Book Consultation <ArrowRight className="ml-2 h-4 w-4" />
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

export default DayCareSurgery;