
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Activity, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ChronicDisease = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Chronic Disease Management"
        subtitle="Comprehensive care for long-term health conditions"
        backgroundImage="https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2940&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Activity className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Chronic Disease Management Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our chronic disease management program is designed to help patients effectively manage and live well with long-term health conditions. We provide personalized care plans, regular monitoring, and ongoing support.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Conditions We Manage</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Diabetes</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Hypertension</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Heart disease</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Asthma and COPD</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Arthritis</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Approach</h3>
                <p className="text-muted-foreground">
                  We take a holistic approach to chronic disease management, addressing not only the physical aspects of the condition but also the emotional and lifestyle factors that affect overall health and wellbeing.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Regular health assessments and monitoring</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Medication management</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Lifestyle counseling</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Support groups</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our chronic disease management services, please contact us.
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

export default ChronicDisease;
