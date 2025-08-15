
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Stethoscope, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const specialistClinicsList = [
  {
    name: "Physician",
    description: "We have professionals who work to care for patients in a variety of ways, from treating chronic illnesses to advising about preventative healthcare.",
    path: "/specialist-clinics/physician",
    icon: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Gynaecology",
    description: "We provide Obstetrics and Gynecology service in our medical care with well trained and experienced Obstetrician and Gynecologists.",
    path: "/specialist-clinics/obstetrics",
    icon: "https://images.unsplash.com/photo-1631815589968-fdb09a223b40?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Paediatric",
    description: "Where our medical specialty deals with the development and care of children and with the diagnosis and treatment of childhood diseases.",
    path: "/specialist-clinics/pediatrician",
    icon: "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=2924&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Dermatology",
    description: "We have professionals who specialize in diagnosing and treating diseases of the skin, hair, nails and mucus membrane.",
    path: "/specialist-clinics/dermatology",
    icon: "https://images.unsplash.com/photo-1612349879030-e4b8b21813f7?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "General surgery",
    description: "Our team of experienced surgeons specializes in a wide range of procedures, including abdominal, gastrointestinal, hernia, breast, and soft tissue surgeries.",
    path: "/services/inpatient",
    icon: "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Obstetrics",
    description: "Obstetrics Services include dealing with all aspects of pregnancy, from prenatal care to post-natal care, and provide therapies to help you get pregnant.",
    path: "/specialist-clinics/obstetrics",
    icon: "https://images.unsplash.com/photo-1632053001332-2742009e763f?q=80&w=2874&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Digital X-Rays",
    description: "Our Digital X-rays are faster and contain less radiation. Our professionals can then zoom into the image to better assess and educate the patient regarding their health.",
    path: "/services/imaging",
    icon: "https://images.unsplash.com/photo-1578496781379-7dcfb995293d?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Orthopedic & Trauma",
    description: "We provide comprehensive care for musculoskeletal injuries and conditions, with specialists trained in treating fractures, joint problems, and sports injuries.",
    path: "/specialist-clinics/orthopedic",
    icon: "https://images.unsplash.com/photo-1609770231080-e321deccc34c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Nephrology",
    description: "Our nephrology specialists provide expert care for kidney diseases and disorders, offering diagnosis, treatment, and management of chronic kidney conditions.",
    path: "/specialist-clinics/nephrology",
    icon: "https://images.unsplash.com/photo-1519494140681-8b17c83e33ba?q=80&w=2874&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Neurology",
    description: "Our neurology clinic provides diagnostic and treatment services for disorders of the brain, spine, and nervous system, with specialized care for neurological conditions.",
    path: "/specialist-clinics/neurology",
    icon: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?q=80&w=2874&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "ENT Services",
    description: "Our ENT specialists provide comprehensive care for ear, nose, and throat conditions, offering both medical treatments and surgical interventions when necessary.",
    path: "/specialist-clinics/ent",
    icon: "https://images.unsplash.com/photo-1589229764554-4a109ab07befq=80&w=2874&auto=format&fit=crop&ixlib=rb-4.0.3"
  },
  {
    name: "Dental Services",
    description: "Our dental clinic provides comprehensive oral health services including preventative care, restorative procedures, and cosmetic dentistry for patients of all ages.",
    path: "/specialist-clinics/dental",
    icon: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
  }
];

const SpecialistClinics = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Specialist Clinics"
        subtitle="Special clinics with substantial cost saving prices & quality standards"
        backgroundImage="https://images.unsplash.com/photo-1584982751601-97dcc096659c?q=80&w=2940&auto=format&fit=crop&ixlib=rb-4.0.3"
      />

      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <div className="bg-primary/10 rounded-full p-4 inline-flex mb-5">
              <Stethoscope className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Specialist Services</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We offer a broad range of specialist services from leading physicians and healthcare providers, delivering expert care for a variety of medical conditions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {specialistClinicsList.map((clinic, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={clinic.icon} 
                    alt={clinic.name} 
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{clinic.name}</h3>
                  <p className="text-muted-foreground mb-4">{clinic.description}</p>
                  <Link 
                    to={clinic.path}
                    className="inline-flex items-center text-primary font-medium hover:underline"
                  >
                    Learn More <ArrowRight size={16} className="ml-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-16">
            <p className="text-lg mb-8">
              Need help finding the right specialist for your condition? Our team is ready to guide you to the appropriate care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
      </section>
    </PageLayout>
  );
};

export default SpecialistClinics;
