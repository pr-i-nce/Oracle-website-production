
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Activity, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PhysiotherapyServices = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Physiotherapy Services"
        subtitle="Restoring movement and function through specialized physical therapy"
        backgroundImage="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Activity className="h-10 w-10 text-primary" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold mb-6">Physiotherapy Department</h2>
            <p className="text-lg mb-6">
              Our Physiotherapy Department focuses on the science of movement and helps people restore, maintain and maximize their physical strength, function, motion and overall well-being by addressing the underlying physical issues. This department assists our patients who have had fractures, muscle problems, stroke and trauma return to their normal self by restoring their bodies' ability to move and function normally.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Our Physiotherapy Services</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Musculoskeletal rehabilitation</strong> (low back pain, subacromial impingements, arthritis, rehabilitation post fractures)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Neuro-rehabilitation</strong> (stroke, spinal cord injuries, Parkinsonism, multiple sclerosis)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Cardiovascular rehabilitation</strong> (pre- and post-operative cardiac rehabilitation)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Chest physiotherapy</strong> (asthma, chronic obstructive pulmonary disease, cystic fibrosis)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Sports rehabilitation</strong> (ACL rupture, tennis elbow soft tissue injuries, golfers' elbow)</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Electrotherapy</strong> - this is treatment by use of a machine e.g., shortwave diathermy, ultrasound, electrical stimulation, interferential therapy or transcutaneous electrical nerve stimulation</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Manual therapy</strong> - special "hands on" manipulative techniques used to relieve pain, pressure and relax tensed soft tissues</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Post-natal exercise</strong> - This is done for pre- and post-delivery mothers in maternity. The exercises aim at firming abdominal and sphincter muscles and reduce post–delivery back pains</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span><strong>Rehabilitation Services</strong> for a variety of conditions</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Approach</h3>
                <p className="text-muted-foreground">
                  At City Gate Specialist Hospital, our physiotherapists take a holistic approach to patient care. We consider all aspects of a patient's health and lifestyle when developing treatment plans, ensuring that therapy is tailored to individual needs and goals. Our team works closely with other medical specialists to provide coordinated care that addresses the full scope of a patient's condition.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">State-of-the-Art Equipment</h3>
                <p className="text-muted-foreground">
                  Our physiotherapy department is equipped with modern therapeutic equipment that enhances the effectiveness of our treatments. This includes ultrasound machines, electrotherapy devices, and specialized exercise equipment that allow our physiotherapists to deliver comprehensive care for a wide range of conditions.
                </p>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                If you are experiencing pain, mobility issues, or are recovering from an injury or surgery, our physiotherapy team is here to help. Contact us to schedule an assessment and begin your journey to improved movement and function.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Book a Physiotherapy Session <ArrowRight className="ml-2 h-4 w-4" />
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

export default PhysiotherapyServices;
