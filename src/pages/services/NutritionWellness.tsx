import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Apple, ArrowRight, Target, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const NutritionWellness = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Nutrition and Wellness"
        subtitle="Our well-trained nutritionist provides advice on healthy lifestyle"
        backgroundImage="https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-8">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Apple className="w-8 h-8 text-primary" />
              </div>
            </div>

            <div className="text-center mb-12">
              <h2 className="section-title">Comprehensive <span className="gradient-text">Nutrition & Wellness</span></h2>
              <p className="section-description">
                Our qualified nutritionist provides personalized dietary counseling and wellness programs 
                to help you achieve optimal health through proper nutrition and lifestyle modifications.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <div className="bg-gradient-to-br from-primary/5 to-secondary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Target className="w-6 h-6 text-primary mr-3" />
                  <h3 className="text-xl font-semibold">Personalized Plans</h3>
                </div>
                <p className="text-muted-foreground">
                  Customized nutrition and wellness plans tailored to your specific health goals, 
                  medical conditions, and lifestyle preferences for sustainable results.
                </p>
              </div>

              <div className="bg-gradient-to-br from-secondary/5 to-primary/5 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Heart className="w-6 h-6 text-secondary mr-3" />
                  <h3 className="text-xl font-semibold">Holistic Approach</h3>
                </div>
                <p className="text-muted-foreground">
                  We address not just nutrition but overall wellness including stress management, 
                  sleep optimization, and physical activity for comprehensive health improvement.
                </p>
              </div>
            </div>

            <div className="bg-gray-50 p-8 rounded-xl mb-8">
              <h3 className="text-2xl font-bold mb-6 text-center">Nutrition & Wellness Services</h3>
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-primary">Nutrition Counseling</h4>
                  <ul className="space-y-2">
                    {[
                      'Dietary assessment and planning',
                      'Weight management programs',
                      'Medical nutrition therapy',
                      'Diabetic diet counseling',
                      'Heart-healthy nutrition',
                      'Sports nutrition'
                    ].map((item, index) => (
                      <li key={index} className="flex items-center">
                        <ArrowRight className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        <span className="text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div>
                  <h4 className="font-semibold text-lg mb-3 text-secondary">Wellness Programs</h4>
                  <ul className="space-y-2">
                    {[
                      'Lifestyle modification programs',
                      'Stress management techniques',
                      'Healthy cooking guidance',
                      'Supplement counseling',
                      'Eating disorder support',
                      'Family nutrition education'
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
              <h3 className="text-2xl font-bold mb-4">Start Your Wellness Journey</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Consult with our nutritionist to develop a personalized plan for better health.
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

export default NutritionWellness;