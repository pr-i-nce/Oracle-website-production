import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Scan, ArrowRight, Zap, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Radiology = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Radiology Services"
        subtitle="Radiology Services Provided"
        backgroundImage="https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Scan className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Advanced <span className="gradient-text">Radiology Services</span></h2>
              <p className="section-description">
                Our radiology department is equipped with modern imaging equipment and staffed by 
                experienced radiologists to provide accurate diagnostic imaging services.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Zap className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Modern Equipment</h3>
                </div>
                <p className="text-muted-foreground">
                  Our state-of-the-art imaging equipment provides high-quality diagnostic images 
                  with reduced radiation exposure and improved patient comfort.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Shield className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">Expert Interpretation</h3>
                </div>
                <p className="text-muted-foreground">
                  Our qualified radiologists provide accurate interpretation and detailed reports 
                  to assist your healthcare provider in making informed treatment decisions.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Imaging Services Available</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-primary">X-Ray Services</h4>
                  <ul className="space-y-2">
                    {[
                      'Chest X-rays',
                      'Bone and joint imaging',
                      'Abdominal X-rays',
                      'Spine imaging',
                      'Extremity X-rays'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center">
                        <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-secondary">Ultrasound</h4>
                  <ul className="space-y-2">
                    {[
                      'Abdominal ultrasound',
                      'Pelvic ultrasound',
                      'Obstetric ultrasound',
                      'Cardiac echo',
                      'Vascular studies'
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
              <h3 className="text-2xl font-bold mb-4">Schedule Your Imaging</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Book your radiology appointment or consult with our team about your imaging needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Book Imaging <ArrowRight className="ml-2 h-4 w-4" />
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

export default Radiology;