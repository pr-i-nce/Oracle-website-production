import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Brain, ArrowRight, Shield, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const MentalHealth = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Mental Health Assessment"
        subtitle="We have experienced clinician and psychiatric nurse and counselor"
        backgroundImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Brain className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Comprehensive <span className="gradient-text">Mental Health Care</span></h2>
              <p className="section-description">
                Our mental health team includes experienced clinicians, psychiatric nurses, and counselors 
                who provide compassionate, evidence-based care for various mental health conditions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Confidential Care</h3>
                </div>
                <p className="text-muted-foreground">
                  All mental health services are provided in a safe, confidential environment 
                  with strict adherence to privacy and professional ethics.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Users className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">Multidisciplinary Team</h3>
                </div>
                <p className="text-muted-foreground">
                  Our team approach ensures comprehensive care involving clinicians, 
                  psychiatric nurses, and counselors working together for optimal outcomes.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Mental Health Services</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-primary">Assessment & Diagnosis</h4>
                  <ul className="space-y-2">
                    {[
                      'Comprehensive mental health evaluation',
                      'Psychiatric assessment',
                      'Psychological testing',
                      'Risk assessment',
                      'Treatment planning',
                      'Medication evaluation'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center">
                        <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-secondary">Treatment & Support</h4>
                  <ul className="space-y-2">
                    {[
                      'Individual counseling',
                      'Group therapy sessions',
                      'Family counseling',
                      'Crisis intervention',
                      'Stress management',
                      'Follow-up care'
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
              <h3 className="text-2xl font-bold mb-4">Get Mental Health Support</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Take the first step towards better mental health. Our team is here to support you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Schedule Assessment <ArrowRight className="ml-2 h-4 w-4" />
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

export default MentalHealth;