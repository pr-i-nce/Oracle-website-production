import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { TestTube, ArrowRight, Clock, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const Laboratory = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Laboratory Services"
        subtitle="We have a well-equipped Category E laboratory services"
        backgroundImage="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <TestTube className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Advanced <span className="gradient-text">Laboratory Services</span></h2>
              <p className="section-description">
                Our Category E laboratory is equipped with state-of-the-art equipment and staffed by 
                qualified laboratory technologists to provide accurate and timely diagnostic testing.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Quick Results</h3>
                </div>
                <p className="text-muted-foreground">
                  Most laboratory tests are processed on-site with rapid turnaround times, 
                  ensuring you get your results when you need them most.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Award className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">Quality Assurance</h3>
                </div>
                <p className="text-muted-foreground">
                  Our laboratory maintains the highest standards of accuracy and precision 
                  through regular quality control measures and equipment calibration.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Available Laboratory Tests</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  'Complete Blood Count (CBC)',
                  'Blood Chemistry Panel',
                  'Liver Function Tests',
                  'Kidney Function Tests',
                  'Lipid Profile',
                  'Diabetes Monitoring',
                  'Thyroid Function Tests',
                  'Cardiac Markers',
                  'Urine Analysis',
                  'Stool Analysis',
                  'Pregnancy Tests',
                  'HIV Testing',
                  'Hepatitis Screening',
                  'Malaria Testing',
                  'Blood Grouping',
                  'ESR & CRP',
                  'Tumor Markers',
                  'Hormone Testing'
                ].map((test, index) => (
                  <div key={index} className="flex items-center">
                    <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                    <span className="text-sm">{test}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="text-center bg-primary/5 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Get Your Tests Done</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Schedule your laboratory tests or walk in for immediate service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Schedule Tests <ArrowRight className="ml-2 h-4 w-4" />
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

export default Laboratory;