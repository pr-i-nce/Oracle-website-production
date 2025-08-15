
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ENTClinic = () => {
  return (
    <PageLayout>
      <PageBanner
        title="ENT Services"
        subtitle="Specialized care for ear, nose, and throat conditions"
        backgroundImage="https://images.unsplash.com/photo-1601649528899-669b8b941300?q=80&w=2874&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-10 w-10 text-primary"
                >
                  <path d="M2 10a3 3 0 0 1 3-3h3a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Z" />
                  <path d="M8 10v7" />
                  <path d="M12 7v10" />
                  <path d="m16 7 1.9 10.7a1 1 0 0 0 2 .1L22 7" />
                </svg>
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Our ENT Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our ENT (Ear, Nose, and Throat) clinic specializes in the diagnosis and treatment of conditions affecting the ear, nose, throat, head, and neck. Our experienced otolaryngologists provide comprehensive care for patients of all ages, from simple ear infections to complex head and neck conditions.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Ear infections and hearing loss</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Sinus infections and disorders</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Throat infections and disorders</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Tonsil and adenoid conditions</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Voice and swallowing disorders</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Sleep apnea and snoring</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Hearing tests and hearing aids</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Balance disorders and dizziness</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Head and neck surgery</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our ENT Specialists</h3>
                <p className="text-muted-foreground">
                  Our ENT specialists are board-certified otolaryngologists with extensive training in the diagnosis and treatment of ear, nose, and throat conditions. They stay up-to-date with the latest advancements in ENT medicine to provide the highest quality care.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Diagnostic Services</h3>
                <p className="text-muted-foreground">
                  We offer a range of diagnostic services, including hearing tests, endoscopic examinations, and imaging studies to accurately diagnose ENT conditions. Early and precise diagnosis is essential for effective treatment.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Surgical and Non-surgical Treatments</h3>
                <p className="text-muted-foreground">
                  We provide both surgical and non-surgical treatments for ENT conditions. When surgery is necessary, our specialists use advanced techniques to minimize recovery time and optimize outcomes. Many conditions can be effectively treated with medication or other non-surgical approaches.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our ENT services or to schedule a consultation, please contact us.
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

export default ENTClinic;
