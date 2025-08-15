
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import CallToAction from "@/components/home/CallToAction";
import { ArrowRight, Stethoscope, Microscope, Heart, Baby, Hospital, Brain } from "lucide-react";

const serviceCategories = [
  {
    id: "primary-care",
    title: "Primary Care",
    icon: <Stethoscope className="h-10 w-10 text-primary" />,
    description: "Comprehensive healthcare services for patients of all ages, focusing on preventive care, routine check-ups, and management of chronic conditions.",
    services: [
      {
        name: "Annual Physical Examinations",
        description: "Comprehensive health assessments to monitor your overall well-being and identify potential health concerns early."
      },
      {
        name: "Chronic Disease Management",
        description: "Ongoing care and management of conditions such as diabetes, hypertension, asthma, and other chronic illnesses."
      },
      {
        name: "Preventive Care",
        description: "Services focused on preventing illness, including vaccinations, screening tests, and lifestyle counseling."
      },
      {
        name: "Acute Illness Treatment",
        description: "Prompt care for non-emergency conditions such as colds, flu, infections, and minor injuries."
      }
    ]
  },
  {
    id: "specialized-care",
    title: "Specialized Medicine",
    icon: <Heart className="h-10 w-10 text-primary" />,
    description: "Expert care in various medical specialties including cardiology, dermatology, orthopedics, and more for targeted treatment of specific conditions.",
    services: [
      {
        name: "Cardiology",
        description: "Diagnosis and treatment of heart conditions, including heart disease, arrhythmias, and hypertension."
      },
      {
        name: "Dermatology",
        description: "Care for skin conditions, including acne, eczema, psoriasis, and skin cancer screenings."
      },
      {
        name: "Orthopedics",
        description: "Treatment for bone and joint issues, including fractures, arthritis, and sports injuries."
      },
      {
        name: "Gastroenterology",
        description: "Care for digestive system disorders, including GERD, IBS, and inflammatory bowel disease."
      },
      {
        name: "Neurology",
        description: "Diagnosis and management of neurological conditions affecting the brain, spinal cord, and nervous system."
      }
    ]
  },
  {
    id: "pediatrics",
    title: "Pediatric Care",
    icon: <Baby className="h-10 w-10 text-primary" />,
    description: "Child-focused health services providing growth and development monitoring, vaccinations, and treatment for childhood illnesses and conditions.",
    services: [
      {
        name: "Well-Child Visits",
        description: "Regular check-ups to monitor growth, development, and overall health of children from birth through adolescence."
      },
      {
        name: "Immunizations",
        description: "Administration of vaccines according to recommended schedules to protect children against preventable diseases."
      },
      {
        name: "Developmental Assessments",
        description: "Evaluations to monitor cognitive, social, and physical development milestones."
      },
      {
        name: "Acute Pediatric Care",
        description: "Treatment for common childhood illnesses such as ear infections, strep throat, and respiratory infections."
      }
    ]
  },
  {
    id: "diagnostics",
    title: "Diagnostic Services",
    icon: <Microscope className="h-10 w-10 text-primary" />,
    description: "State-of-the-art diagnostic testing including laboratory services, imaging, and various screening procedures to accurately identify health issues.",
    services: [
      {
        name: "Laboratory Services",
        description: "Comprehensive blood work, urinalysis, and other laboratory tests to diagnose and monitor various health conditions."
      },
      {
        name: "Imaging Services",
        description: "X-rays, ultrasounds, CT scans, and MRIs for detailed visualization of internal structures."
      },
      {
        name: "Cardiac Diagnostics",
        description: "EKGs, stress tests, and echocardiograms to evaluate heart health and function."
      },
      {
        name: "Respiratory Testing",
        description: "Pulmonary function tests to assess lung capacity and diagnose respiratory conditions."
      }
    ]
  },
  {
    id: "preventive-health",
    title: "Preventive Health",
    icon: <Hospital className="h-10 w-10 text-primary" />,
    description: "Services focused on preventing illness and maintaining optimal health through screenings, vaccinations, and lifestyle counseling.",
    services: [
      {
        name: "Health Screenings",
        description: "Regular screenings for various conditions including cancer, diabetes, hypertension, and cholesterol."
      },
      {
        name: "Immunizations",
        description: "Vaccines for children and adults to prevent infectious diseases."
      },
      {
        name: "Health Risk Assessments",
        description: "Comprehensive evaluations to identify potential health risks based on medical history and lifestyle factors."
      },
      {
        name: "Lifestyle Counseling",
        description: "Guidance on nutrition, exercise, stress management, and other lifestyle factors that impact health."
      }
    ]
  },
  {
    id: "mental-health",
    title: "Mental Health Services",
    icon: <Brain className="h-10 w-10 text-primary" />,
    description: "Comprehensive mental health care including assessment, counseling, therapy, and medication management for various psychological conditions.",
    services: [
      {
        name: "Psychiatric Evaluations",
        description: "Thorough assessments to diagnose mental health conditions and determine appropriate treatment plans."
      },
      {
        name: "Counseling and Therapy",
        description: "Individual, family, and group therapy sessions to address various mental health concerns."
      },
      {
        name: "Medication Management",
        description: "Prescription and monitoring of medications for mental health conditions."
      },
      {
        name: "Stress Management",
        description: "Techniques and strategies to effectively manage stress and improve mental well-being."
      }
    ]
  }
];

const Services = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Our Services"
        subtitle="Comprehensive healthcare services tailored to meet your medical needs"
        backgroundImage="/Oracle/Oracle-34.jpg"
      />
      
      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Comprehensive <span className="gradient-text">Healthcare Services</span></h2>
            <p className="section-description">
              At Oracle Healthcare, we offer a wide range of medical services to address various healthcare needs. Our team of specialists is dedicated to providing expert care in numerous medical fields.
            </p>
          </div>
          
          {serviceCategories.map((category, index) => (
            <div 
              key={category.id} 
              id={category.id}
              className={`py-12 md:py-20 ${index % 2 === 1 ? 'bg-gray-50' : ''}`}
            >
              <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                  <div className={`${index % 2 === 1 ? 'order-first md:order-last' : ''}`}>
                    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-8 mb-4">
                      {category.icon}
                    </div>
                    <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">{category.title}</h2>
                    <p className="text-lg text-muted-foreground mb-6">{category.description}</p>
                    
                    <ul className="space-y-5">
                      {category.services.map((service, serviceIndex) => (
                        <li key={serviceIndex} className="bg-white p-5 rounded-lg shadow-sm border border-gray-100">
                          <h3 className="text-xl font-semibold mb-2">{service.name}</h3>
                          <p className="text-muted-foreground">{service.description}</p>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="rounded-2xl overflow-hidden shadow-lg">
                    <img 
                      src={`/Oracle/Oracle-${35 + index}.jpg`} 
                      alt={`${category.title} services`}
                      className="w-full h-full object-cover aspect-[4/3]" 
                    />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Insurance Section */}
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Insurance <span className="gradient-text">Information</span></h2>
            <p className="section-description">
              We work with a variety of insurance providers to make healthcare accessible to our patients.
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm p-8">
            <p className="mb-6">
              Oracle Healthcare accepts most major insurance plans. We are committed to working with you to maximize your insurance benefits and minimize out-of-pocket expenses. Please contact our office to verify whether we accept your specific insurance plan.
            </p>
            
            <h3 className="text-xl font-semibold mb-4">Accepted Insurance Providers:</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[
                "Aetna",
                "Blue Cross Blue Shield",
                "Cigna",
                "Humana",
                "Medicare",
                "Medicaid",
                "United Healthcare",
                "TriCare",
                "Kaiser Permanente"
              ].map((provider, index) => (
                <div key={index} className="flex items-center">
                  <ArrowRight size={16} className="text-primary mr-2" />
                  <span>{provider}</span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 p-4 bg-primary/10 rounded-lg">
              <p className="text-sm">
                <strong>Note:</strong> Insurance coverage varies based on individual plans and policies. We recommend contacting your insurance provider to verify coverage details for specific services.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      <CallToAction />
    </PageLayout>
  );
};

export default Services;
