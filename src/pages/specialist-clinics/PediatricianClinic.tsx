
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Baby, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const PediatricianClinic = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Pediatrician Services"
        subtitle="Specialized healthcare for infants, children, and adolescents"
        backgroundImage="https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2924&auto=format&fit=crop"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Baby className="h-10 w-10 text-primary" />
              </div>
            </div>

            <h2 className="text-3xl font-bold mb-6">Our Pediatric Services</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Our pediatric clinic provides comprehensive healthcare services for children from birth through adolescence. Our experienced pediatricians and healthcare professionals are dedicated to providing high-quality, compassionate care to help your child grow and thrive.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Services Offered</h3>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Well-child check-ups</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Immunizations</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Sick visits and urgent care</span>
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
                  <span>Developmental screenings</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Behavioral consultations</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Sports physicals</span>
                </li>
                <li className="flex items-start">
                  <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Nutritional counseling</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8 mb-12">
              <div>
                <h3 className="text-2xl font-bold mb-4">Our Pediatric Team</h3>
                <p className="text-muted-foreground">
                  Our pediatric team includes board-certified pediatricians, pediatric nurses, and support staff who specialize in children's health. They are not only qualified medical professionals but also individuals who are passionate about working with children and families.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Child-Friendly Environment</h3>
                <p className="text-muted-foreground">
                  We have created a welcoming and child-friendly environment to help ease any anxiety your child might feel about visiting the doctor. Our waiting and exam rooms are designed with children in mind, with colorful decor, toys, and books to help them feel comfortable.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Developmental Approach</h3>
                <p className="text-muted-foreground">
                  We take a developmental approach to pediatric care, recognizing that each child grows and develops at their own pace. We monitor developmental milestones and provide guidance and support to help your child reach their full potential.
                </p>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                For more information about our pediatric services or to schedule an appointment, please contact us.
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

export default PediatricianClinic;
