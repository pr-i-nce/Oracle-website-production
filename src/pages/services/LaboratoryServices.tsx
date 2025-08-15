
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { FlaskConical, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const LaboratoryServices = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Laboratory and Pathology Services"
        subtitle="Advanced diagnostic testing for accurate and timely results"
        backgroundImage="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2880&auto=format&fit=crop&ixlib=rb-4.0.3"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8 flex items-center justify-center md:justify-start">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                <FlaskConical className="h-10 w-10 text-primary" />
              </div>
            </div>
            
            <h2 className="text-3xl font-bold mb-6">Advanced Laboratory Services</h2>
            <p className="text-lg mb-6">
              Our lab is one of the best equipped, well-staffed and offering a wide variety of specialized tests in the region. We offer all routine laboratory tests, specialized & referral laboratory tests. Our goal is to improve the health of our community by providing timely, accurate and cost-effective testing services.
            </p>

            <div className="bg-gray-50 p-8 rounded-xl mb-12">
              <h3 className="text-2xl font-bold mb-4">Our Laboratory Services</h3>
              <p className="mb-4">Our staff of highly trained personnel is dedicated to providing reliable test results to give you and your doctor a better understanding of your health. We provide a full range of testing services which include:</p>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-6">
                <li className="flex items-center">
                  <span className="bg-primary/20 rounded-full p-1 mr-2">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Chemistry</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-primary/20 rounded-full p-1 mr-2">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Microbiology</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-primary/20 rounded-full p-1 mr-2">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Coagulation</span>
                </li>
                <li className="flex items-center">
                  <span className="bg-primary/20 rounded-full p-1 mr-2">
                    <ArrowRight size={16} className="text-primary" />
                  </span>
                  <span>Immunology</span>
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-4">Advanced Equipment</h3>
                <p className="text-muted-foreground">
                  Our laboratory is equipped with state-of-the-art technology to ensure accurate and reliable results. We use advanced diagnostic equipment that allows us to perform a wide range of tests with precision and efficiency.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Experienced Professionals</h3>
                <p className="text-muted-foreground">
                  Our team consists of highly qualified medical technologists, clinical scientists, and support staff who are committed to maintaining the highest standards of quality and service. They undergo continuous education and training to stay updated with the latest advances in laboratory medicine.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-bold mb-4">Quality Assurance</h3>
                <p className="text-muted-foreground">
                  We adhere to strict quality control measures to ensure the accuracy and reliability of our test results. Our laboratory participates in external quality assessment programs to continuously validate our testing processes and outcomes.
                </p>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-lg font-medium mb-6">
                Whether you need routine blood tests, specialized diagnostic services, or pathology consultations, our laboratory is equipped to provide accurate and timely results to support your healthcare needs.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="rounded-full">
                  <Link to="/contact">
                    Schedule a Test <ArrowRight className="ml-2 h-4 w-4" />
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

export default LaboratoryServices;
