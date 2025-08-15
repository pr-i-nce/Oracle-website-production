
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Stethoscope, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PhysicianClinic = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Physician Services"
        subtitle="Comprehensive internal medicine care"
        backgroundImage="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Stethoscope className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Our Physician Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our physician clinic provides comprehensive internal medicine care for adults. Our experienced physicians are dedicated to diagnosing and treating a wide range of health conditions, as well as providing preventive care to help you maintain good health.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Comprehensive health evaluations</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Diagnosis and treatment of acute illnesses</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Management of chronic conditions</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Preventive care and screenings</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Health education and counseling</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Physicians</h3>
                <p className="text-muted-foreground">
                  Our physicians are board-certified internal medicine specialists with extensive experience in diagnosing and treating a wide range of adult health conditions. They are committed to providing patient-centered care and staying up-to-date with the latest medical advancements.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Conditions We Treat</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Hypertension</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Diabetes</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Heart disease</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Respiratory conditions</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Gastrointestinal disorders</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Infectious diseases</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our physician services or to schedule an appointment, please contact us.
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

export default PhysicianClinic;
