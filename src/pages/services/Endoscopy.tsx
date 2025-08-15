import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Activity, ArrowRight, Shield, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Endoscopy = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Endoscopy Services"
        subtitle="Diagnostic and Therapeutic Upper and Lower Endoscopy"
        backgroundImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Advanced <span className="gradient-text">Endoscopy Services</span></h2>
              <p className="section-description">
                Our state-of-the-art endoscopy unit provides comprehensive diagnostic and therapeutic procedures 
                for gastrointestinal conditions using the latest medical technology.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Eye className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Diagnostic Procedures</h3>
                </div>
                <p className="text-muted-foreground">
                  Comprehensive visual examination of the digestive tract to diagnose various 
                  gastrointestinal conditions with minimal discomfort.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">Therapeutic Interventions</h3>
                </div>
                <p className="text-muted-foreground">
                  Advanced therapeutic procedures including polyp removal, bleeding control, 
                  and other minimally invasive treatments.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Endoscopy Procedures</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-primary">Upper Endoscopy</h4>
                  <ul className="space-y-2">
                    {[
                      'Esophagogastroduodenoscopy (EGD)',
                      'Stomach and duodenum examination',
                      'Peptic ulcer evaluation',
                      'GERD assessment',
                      'Upper GI bleeding investigation'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center">
                        <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-secondary">Lower Endoscopy</h4>
                  <ul className="space-y-2">
                    {[
                      'Colonoscopy',
                      'Flexible sigmoidoscopy',
                      'Polyp detection and removal',
                      'Colon cancer screening',
                      'Inflammatory bowel disease evaluation'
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
              <h3 className="text-2xl font-bold mb-4">Schedule Your Endoscopy</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Our experienced gastroenterologists are ready to provide you with expert endoscopic care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Book Procedure <ArrowRight className="ml-2 h-4 w-4" />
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

export default Endoscopy;