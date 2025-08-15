
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Stethoscope, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const OutpatientServices = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Outpatient Services"
        subtitle="Quality healthcare services for walk-in patients"
        backgroundImage="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-medical-100 rounded-full p-4 inline-flex mb-4">
                <Stethoscope className="h-10 w-10 text-medical-600" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6 text-medical-950">Our Outpatient Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              We provide comprehensive outpatient care with special focus on quality and patient comfort. Our services are designed to give you the best possible care without the need for hospital admission.
            </p>

            <div className="bg-medical-50 p-8 rounded-xl mb-12 border border-medical-100">
              <h3 className="text-2xl font-bold mb-4 text-medical-900">What We Offer</h3>
              <ul className="space-y-3">
                {[
                  "General consultation and diagnosis",
                  "Specialist consultations",
                  "Minor procedures and treatments",
                  "Preventive healthcare services",
                  "Follow-up care and monitoring"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <span className="bg-medical-100 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-medical-600" />
                    </span>
                    <span className="text-medical-800">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4 text-medical-900">Our Medical Team</h3>
                <p className="text-medical-700">
                  Our outpatient department is staffed with experienced healthcare professionals who are dedicated to providing the highest quality of care. The team includes general practitioners, specialists, nurses, and support staff.
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-4 text-medical-900">Visiting Hours</h3>
                <p className="text-medical-700">
                  Our outpatient services are available Monday through Saturday from 8:00 AM to 8:00 PM. Emergency services are available 24/7.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-medical-100">
              <p className="text-lg font-medium mb-6 text-medical-800">
                To schedule an appointment or learn more about our outpatient services, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-medical-600 hover:bg-medical-700 text-white rounded-full">
                  <Link to="/contact">
                    Schedule an Appointment <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button 
                  asChild 
                  variant="outline" 
                  size="lg" 
                  className="rounded-full border-medical-600 text-medical-700 hover:bg-medical-50"
                >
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

export default OutpatientServices;
