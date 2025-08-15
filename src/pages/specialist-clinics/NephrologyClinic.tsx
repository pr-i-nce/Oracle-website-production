
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Activity, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NephrologyClinic = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Nephrology Clinic"
        subtitle="Expert care for kidney diseases and disorders"
        backgroundImage="https://images.unsplash.com/photo-1631815589068-dc4f14eacf4f?q=80&w=2874&auto=format&fit=crop&ixlib=rb-4.0.3"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Activity className="h-10 w-10 text-primary" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold mb-6">Welcome to our Nephrology Clinic</h2>
            <p className="text-lg mb-6">
              Our Nephrology Clinic provides comprehensive care for patients with kidney diseases and disorders. Led by experienced nephrologists, we offer diagnosis, treatment, and ongoing management for acute and chronic kidney conditions.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Our Nephrology Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Diagnosis and management of chronic kidney disease (CKD)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Treatment of glomerular diseases</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Management of hypertension related to kidney disease</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Kidney stone evaluation and prevention</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Electrolyte disorders treatment</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Care of patients who have had kidney transplants</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Peritoneal dialysis services</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Hemodialysis services</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Nephrology Team</h3>
                <p className="text-muted-foreground">
                  Our nephrology specialists have extensive training and experience in the diagnosis and management of kidney diseases. They work closely with other medical specialists, including cardiologists, endocrinologists, and urologists, to provide comprehensive care for patients with complex medical needs.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Patient Education</h3>
                <p className="text-muted-foreground">
                  We believe that informed patients are better equipped to manage their kidney health. Our team provides education about kidney disease, dietary recommendations, medication management, and lifestyle modifications that can help slow the progression of kidney disease and improve quality of life.
                </p>
              </div>
            </div>

            <div className="bg-primary/5 p-8 rounded-xl">
              <h3 className="text-2xl font-bold mb-4">Related Services</h3>
              <p className="mb-4">Our nephrology services work in conjunction with other specialized departments:</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <Link 
                  to="/services/dialysis" 
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow flex items-center"
                >
                  <ArrowRight size={16} className="text-primary mr-2" />
                  <span>Renal Dialysis Services</span>
                </Link>
                <Link 
                  to="/specialist-clinics/urology" 
                  className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow flex items-center"
                >
                  <ArrowRight size={16} className="text-primary mr-2" />
                  <span>Urology Clinic</span>
                </Link>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                To schedule an appointment with our nephrology specialists, please contact our clinic.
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

export default NephrologyClinic;
