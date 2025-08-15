
import { FlaskConical, Users, Pill, BedDouble, ScanLine, Baby, Activity, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const departments = [
  {
    title: "Laboratory",
    icon: <FlaskConical className="h-10 w-10 text-primary" />,
    description: "Our laboratory is committed to providing accurate, timely, and comprehensive diagnostic testing to support patient care. Staffed by highly trained medical technologists and equipped with advanced instrumentation, our lab operates 24/7 to ensure rapid turnaround for both routine and emergency tests.",
    link: "/services/laboratory"
  },
  {
    title: "Outpatient services",
    icon: <Users className="h-10 w-10 text-primary" />,
    description: "Our outpatient services are designed for your convenience—offering expert medical care without the need for an overnight stay. From routine check-ups to specialized consultations, we provide fast, accessible, and high-quality care in a comfortable setting.",
    link: "/services/outpatient"
  },
  {
    title: "Pharmacy",
    icon: <Pill className="h-10 w-10 text-primary" />,
    description: "Our in-house pharmacy provides patients with convenient access to a wide range of prescription medications, over-the-counter drugs, and medical supplies. The pharmacy is staffed by licensed pharmacists.",
    link: "/services/pharmacy"
  },
  {
    title: "Inpatient Services",
    icon: <BedDouble className="h-10 w-10 text-primary" />,
    description: "We provide round-the-clock inpatient care in a safe, supportive, and healing environment. Our dedicated medical team ensures every patient receives personalized treatment, comfort, and attention during their stay.",
    link: "/services/inpatient"
  },
  {
    title: "Imaging Centre",
    icon: <ScanLine className="h-10 w-10 text-primary" />,
    description: "We are equipped with full range of diagnostic imaging services with the latest technology, including CT, ultrasound, digital X-ray, echo/ECG and image guided biopsies among others. We provide accurate and timely imaging to support diagnosis and treatment across all medical specialties.",
    link: "/services/imaging"
  },
  {
    title: "Maternity",
    icon: <Baby className="h-10 w-10 text-primary" />,
    description: "We are honored to be part of your journey into parenthood. Our dedicated maternity team offers expert, compassionate care in a safe and supportive environment. From prenatal visits to delivery and postnatal support, we ensure you receive personalized attention every step of the way.",
    link: "/services/maternity"
  },
  {
    title: "Renal Unit",
    icon: <Activity className="h-10 w-10 text-primary" />,
    description: "Our Renal Unit provides comprehensive care for patients with acute and chronic kidney diseases. We offer a full range of diagnostic, therapeutic, and support services, including dialysis and ongoing nephrology consultations.",
    link: "/services/renal-dialysis"
  },
  {
    title: "Theatres",
    icon: <Stethoscope className="h-10 w-10 text-primary" />,
    description: "Operating theatres are equipped with the latest surgical technology to support a wide range of procedures across multiple specialties, including general surgery, orthopedics, obstetrics and gynecology, ENT, and more.",
    link: "/services/general-surgery"
  }
];

const DepartmentsSection = () => {
  return (
    <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Our <span className="gradient-text">Departments</span></h2>
          <p className="section-description">
            We are dedicated to providing quality medical care at an affordable cost
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {departments.map((department, index) => (
            <Link 
              key={index}
              to={department.link}
              onClick={() => window.scrollTo(0, 0)}
              className="bg-white rounded-xl p-6 shadow-md border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all duration-300 flex flex-col h-full"
            >
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-5">
                {department.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{department.title}</h3>
              <p className="text-muted-foreground text-sm">{department.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DepartmentsSection;
