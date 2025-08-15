
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Pill, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Pharmacy = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Pharmacy Services"
        subtitle="Quality medications and pharmaceutical care"
        backgroundImage="https://images.unsplash.com/photo-1587854692152-cbe660dbde88?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Pill className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Our Pharmacy Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our pharmacy provides comprehensive pharmaceutical services, including prescription medications, over-the-counter products, and medication counseling. Our team of licensed pharmacists works closely with healthcare providers to ensure safe and effective medication use.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Prescription filling and refills</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Medication therapy management</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Medication counseling</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Over-the-counter products</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Health and wellness products</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Pharmacy Team</h3>
                <p className="text-muted-foreground">
                  Our team of licensed pharmacists is dedicated to providing personalized care and support. They are available to answer your questions about medications and help you manage your health.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Hours of Operation</h3>
                <p className="text-muted-foreground">
                  Our pharmacy is open Monday through Saturday from 8:00 AM to 8:00 PM. Emergency pharmacy services are available 24/7 for inpatients.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our pharmacy services, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Contact Us <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <a href="tel:+254784531098">
                    Call Pharmacy: (0784) 531-098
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

export default Pharmacy;
