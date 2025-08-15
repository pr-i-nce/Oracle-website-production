
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Menu, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const DentalClinic = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Dental Services"
        subtitle="Comprehensive oral health care for all ages"
        backgroundImage="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Menu className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Our Dental Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our dental clinic provides comprehensive oral health services for patients of all ages. From routine check-ups to specialized dental procedures, our team is committed to helping you maintain a healthy and beautiful smile.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Dental examinations and cleanings</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Fillings and restorations</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Root canal therapy</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Extractions</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Crowns and bridges</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Dental implants</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Dentures</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Pediatric dentistry</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Cosmetic dentistry</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Dental Team</h3>
                <p className="text-muted-foreground">
                  Our dental team includes experienced dentists, dental hygienists, and dental assistants who are dedicated to providing high-quality care in a comfortable environment. They stay up-to-date with the latest advancements in dental technology and techniques to ensure you receive the best possible care.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Approach</h3>
                <p className="text-muted-foreground">
                  We believe in preventive care and patient education to help you maintain optimal oral health. We take the time to explain procedures, discuss treatment options, and answer your questions so you can make informed decisions about your dental care.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Comfortable Environment</h3>
                <p className="text-muted-foreground">
                  We understand that visiting the dentist can cause anxiety for some patients. That's why we've created a calm, comfortable environment and offer options to help you relax during your visit. Our goal is to make your dental experience as pleasant as possible.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our dental services or to schedule an appointment, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Schedule an Appointment <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="rounded-full">
                  <a href="tel:+254784531098">
                    Call Now: (0784) 531-098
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

export default DentalClinic;
