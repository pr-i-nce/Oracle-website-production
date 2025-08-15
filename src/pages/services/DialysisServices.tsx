
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Activity, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const DialysisServices = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Dialysis Services"
        subtitle="Comprehensive renal care with a focus on patient comfort and wellbeing"
        backgroundImage="https://images.unsplash.com/photo-1666214280557-f1b5022eb634?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <Activity className="h-10 w-10 text-primary" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold mb-6">Welcome to our Renal Unit</h2>
            <p className="text-lg mb-6">
              We specialize in comprehensive care for patients with kidney-related conditions. Our team of experienced nephrologists, nurses, and support staff is dedicated to providing the highest quality of care, with a strong focus on dialysis services.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Dialysis Services</h3>
              <p className="mb-4">We offer state-of-the-art dialysis treatments.</p>
              <ul className="list-disc pl-6 mb-6 space-y-2">
                <li className="text-muted-foreground">
                  <strong className="text-foreground">Hemodialysis:</strong> Our outpatient hemodialysis program provides patients with a comfortable and supportive environment. Treatments are tailored to meet individual needs, ensuring optimal outcomes.
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Patient-Centered Care</h3>
                <p className="text-muted-foreground">
                  At our Renal Unit, we understand that every patient's journey is unique. Our multidisciplinary team works closely with each patient to develop personalized treatment plans that address their specific health needs and lifestyle preferences.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Education and Support</h3>
                <p className="text-muted-foreground">
                  We believe that education is key to managing kidney health. Our unit offers resources, workshops, and counseling to help patients and their families understand their condition and treatment options. We are committed to empowering our patients with the knowledge they need to make informed decisions about their care.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Commitment to Excellence</h3>
                <p className="text-muted-foreground">
                  Our Renal Unit is equipped with advanced technology and adheres to the highest safety standards to ensure the well-being of our patients. We continuously strive for excellence in patient care and outcomes.
                </p>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                If you or a loved one is in need of dialysis services, our team is here to help. Contact us today to learn more about our services and how we can support you on your journey to better kidney health.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Contact Us <ArrowRight className="ml-2 h-4 w-4" />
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

export default DialysisServices;
