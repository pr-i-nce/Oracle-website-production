
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { ScanLine, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const ImagingServices = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Imaging Services"
        subtitle="Advanced diagnostic imaging for accurate diagnosis and treatment planning"
        backgroundImage="https://images.unsplash.com/photo-1588776813677-65f4499c6d48?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
      />

      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <div className="mb-8 flex items-center">
                <div className="bg-primary/10 rounded-full p-4 inline-flex mb-4">
                  <ScanLine className="h-10 w-10 text-primary" />
                </div>
              </div>
              
              <h2 className="text-3xl font-bold mb-6">Imaging Center</h2>
              <p className="text-lg mb-6">
                Our department has highly trained professionals who have broad experience and knowledge to perform diagnostic procedures such as general radiology, computerized tomography (CT Scan), mammography, panoramic x-ray, magnetic resonance imaging (MRI) and ultrasonography.
              </p>
              
              <p className="mb-6">
                We perform the full range of conventional imaging studies of all organs and systems in the human body. All of our services are performed by compassionate and experienced radiologists and technologists in a friendly, patient-centered environment.
              </p>

              <div className="bg-gray-50 p-6 rounded-xl mb-8">
                <h3 className="text-xl font-bold mb-4">Types of diagnostic imaging services we offer include:</h3>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Bone Densitometry (BEXA)</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Computerized Tomography (CT) Scan</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Magnetic Resonance Imaging (MRI) Scan</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>PET/CT scan</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Positron Emission Tomography (PET) Scan</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>Ultrasound</span>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                      <ArrowRight size={16} className="text-primary" />
                    </span>
                    <span>X-Ray</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <h3 className="text-2xl font-bold mb-4">Our Advantages</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold">Onsite radiologist to interpret imaging modalities</h4>
                    <p className="text-muted-foreground">Our hospital is proud to offer the expertise of onsite radiologists who provide prompt and accurate interpretation of all imaging modalities.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold">Same day results</h4>
                    <p className="text-muted-foreground">Our advanced technology and expert team work efficiently to ensure you get the answers you need—fast. Because when it comes to your health, every moment counts.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="rounded-full">
                    <Link to="/contact">
                      Schedule an Imaging Test <ArrowRight className="ml-2 h-4 w-4" />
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
            
            <div>
              <div className="rounded-xl overflow-hidden shadow-md mb-6">
                <img 
                  src="public/lovable-uploads/f0da1adb-403e-4592-86c6-c2bf1c96cf54.png" 
                  alt="CT Scan Machine" 
                  className="w-full h-auto"
                />
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="text-xl font-bold mb-3">State-of-art imaging equipment</h3>
                  <p className="text-muted-foreground">
                    We are committed to providing the highest standard of care through the use of advanced laboratory and imaging technologies, ensuring accurate diagnosis and effective treatment planning.
                  </p>
                </div>
                
                <div className="bg-primary/10 p-6 rounded-xl">
                  <h3 className="text-xl font-bold mb-3">Why Choose Our Imaging Center</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start">
                      <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                        <ArrowRight size={16} className="text-primary" />
                      </span>
                      <span>Latest imaging technology</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                        <ArrowRight size={16} className="text-primary" />
                      </span>
                      <span>Experienced radiologists and technicians</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                        <ArrowRight size={16} className="text-primary" />
                      </span>
                      <span>Prompt scheduling and quick results</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                        <ArrowRight size={16} className="text-primary" />
                      </span>
                      <span>Comfortable and patient-friendly environment</span>
                    </li>
                    <li className="flex items-start">
                      <span className="bg-primary/20 rounded-full p-1 mr-2 mt-1">
                        <ArrowRight size={16} className="text-primary" />
                      </span>
                      <span>Insurance accepted</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default ImagingServices;
