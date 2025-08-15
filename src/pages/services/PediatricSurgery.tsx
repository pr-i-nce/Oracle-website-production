
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Baby, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PediatricSurgery = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Pediatric Surgery"
        subtitle="Specialized surgical care for children"
        backgroundImage="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2924&auto=format&fit=crop&ixlib=rb-4.0.3"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Baby className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Pediatric Surgery Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our pediatric surgery department specializes in providing surgical care tailored specifically for infants, children, and adolescents. We understand that children require specialized care and our team is trained to address their unique needs before, during, and after surgery.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Our Pediatric Surgical Procedures</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>General pediatric surgery</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Minimally invasive procedures</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Neonatal surgery</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Treatment of birth defects</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Pediatric urological procedures</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Child-Friendly Environment</h3>
                <p className="text-muted-foreground">
                  We have created a child-friendly environment to help reduce anxiety and make the surgical experience less stressful for our young patients and their families. Our facilities are designed with children in mind, with colorful decor, play areas, and other amenities to help them feel more comfortable.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Family-Centered Care</h3>
                <p className="text-muted-foreground">
                  We believe in family-centered care and encourage parents to be involved in their child's treatment. Our team takes the time to explain procedures, answer questions, and address concerns to help families understand their child's condition and treatment plan.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our pediatric surgery services or to schedule a consultation, please contact us.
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

export default PediatricSurgery;
