
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Activity, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const UrologyClinic = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Urology Clinic"
        subtitle="Specialized care for urinary tract and reproductive system conditions"
        backgroundImage="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2880&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Activity className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Urology Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our urology clinic specializes in the diagnosis and treatment of conditions affecting the urinary tract and male reproductive system. Our experienced urologists provide comprehensive care using the latest techniques and technologies.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Urological evaluations</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Treatment of urinary tract infections</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Management of kidney stones</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Prostate health services</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Treatment of incontinence</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Male fertility evaluations</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Urological surgeries</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Team</h3>
                <p className="text-muted-foreground">
                  Our urology team includes board-certified urologists and specialized nurses who are experienced in treating a wide range of urological conditions. They are committed to providing personalized care and improving the quality of life for our patients.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Advanced Diagnostics</h3>
                <p className="text-muted-foreground">
                  We offer advanced diagnostic services including urodynamic studies, cystoscopy, and imaging to accurately diagnose urological conditions. Early and precise diagnosis is key to effective treatment.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Minimally Invasive Procedures</h3>
                <p className="text-muted-foreground">
                  When surgical intervention is necessary, we prioritize minimally invasive techniques whenever possible. These procedures typically result in less pain, shorter recovery times, and fewer complications compared to traditional surgery.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our urology services or to schedule a consultation, please contact us.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Schedule a Consultation <ArrowRight className="ml-2 h-4 w-4" />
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

export default UrologyClinic;
