
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Brain, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PsychiatryClinic = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Psychiatry and Counseling Services"
        subtitle="Comprehensive mental health care and support"
        backgroundImage="https://images.unsplash.com/photo-1541199249251-f713e6145474?q=80&w=2874&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Brain className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Mental Health Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our psychiatry and counseling clinic provides comprehensive mental health services for individuals of all ages. We offer a supportive and confidential environment where you can receive the care and support you need for your mental wellbeing.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Psychiatric evaluations</span>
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
                  <span>Individual therapy</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Group therapy</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Family therapy</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Child and adolescent psychiatry</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Conditions We Treat</h3>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Depression</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Anxiety disorders</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Bipolar disorder</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>PTSD</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>ADHD</span>
                  </li>
                  <li className="flex items-center">
                    <span className="bg-primary/20 rounded-full p-1 mr-2">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Substance use disorders</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Team</h3>
                <p className="text-muted-foreground">
                  Our mental health team includes psychiatrists, psychologists, and counselors who specialize in different areas of mental health. They work together to provide comprehensive care tailored to your specific needs.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Approach</h3>
                <p className="text-muted-foreground">
                  We take a holistic approach to mental health, addressing not only the symptoms but also the underlying causes of mental health issues. We believe in treating the whole person and providing tools and strategies for long-term wellbeing.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our psychiatry and counseling services or to schedule an appointment, please contact us.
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

export default PsychiatryClinic;
