import PageLayout from '@/components/layout/PageLayout';
import PageBanner from '@/components/common/PageBanner';
import { Building2, Handshake } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const Associates = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Our Associates"
        subtitle="Building partnerships for better healthcare delivery and comprehensive medical services"
        backgroundImage="/Oracle/Oracle-22.jpg"
      />

      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Partnership <span className="gradient-text">Network</span></h2>
            <p className="section-description">
              We collaborate with leading organizations to ensure comprehensive healthcare services and excellent patient care.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <Building2 className="w-8 h-8 text-primary" />
                </div>
                <CardTitle className="text-xl">Corporate Credit Customers</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  We partner with many companies to ensure quality service delivery through corporate healthcare packages. 
                  Our corporate partnerships provide employees with access to comprehensive medical services, 
                  preventive care, and specialized treatments at preferential rates.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="group hover:shadow-lg transition-all duration-300">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-secondary/20 transition-colors">
                  <Handshake className="w-8 h-8 text-secondary" />
                </div>
                <CardTitle className="text-xl">Collaboration</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center text-base leading-relaxed">
                  We collaborate with other healthcare providers and medical institutions to enhance our service delivery. 
                  These partnerships allow us to offer specialized services, share best practices, and ensure our patients 
                  receive the highest standard of medical care through our network of trusted partners.
                </CardDescription>
              </CardContent>
            </Card>
          </div>

          <div className="mt-16 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-8 text-center">
            <h3 className="text-2xl font-bold mb-4">Partner With Us</h3>
            <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
              Are you interested in establishing a partnership with Oracle Healthcare? 
              We welcome collaborations that enhance healthcare delivery in our community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="mailto:info@oraclehealthcare.co.ke" 
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
              >
                Email Us
              </a>
              <a 
                href="tel:+254745942180" 
                className="inline-flex items-center justify-center px-6 py-3 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition-colors"
              >
                Call Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Associates;