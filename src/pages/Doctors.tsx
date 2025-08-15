
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import CallToAction from "@/components/home/CallToAction";
import { Facebook, Twitter, Linkedin } from "lucide-react";

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialty: "Family Medicine",
    education: "MD, University of California, San Francisco",
    biography: "Dr. Johnson has over 15 years of experience in family medicine, specializing in preventive care and chronic disease management. She is dedicated to building long-term relationships with her patients and providing comprehensive care for the entire family.",
    image: "/Oracle/Oracle-25.jpg"
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialty: "Cardiology",
    education: "MD, Harvard Medical School",
    biography: "Dr. Chen is a board-certified cardiologist with expertise in advanced cardiac care and interventional procedures. He has conducted extensive research in cardiovascular health and is committed to helping patients maintain optimal heart health through both preventive measures and specialized treatments.",
    image: "/Oracle/Oracle-26.jpg"
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialty: "Pediatrics",
    education: "MD, Johns Hopkins University School of Medicine",
    biography: "Dr. Rodriguez specializes in pediatric care, providing compassionate and thorough healthcare for children from birth through adolescence. With her warm approach, she creates a comfortable environment for both young patients and their parents, focusing on healthy development and preventive care.",
    image: "/Oracle/Oracle-27.jpg"
  },
  {
    id: 4,
    name: "Dr. James Williams",
    specialty: "Orthopedics",
    education: "MD, Yale School of Medicine",
    biography: "Dr. Williams is an orthopedic specialist with expertise in joint replacements, sports medicine, and musculoskeletal conditions. He employs both surgical and non-surgical approaches to help patients recover from injuries and manage chronic conditions affecting bones, joints, and muscles.",
    image: "/Oracle/Oracle-28.jpg"
  },
  {
    id: 5,
    name: "Dr. Lisa Patel",
    specialty: "Dermatology",
    education: "MD, Stanford University School of Medicine",
    biography: "Dr. Patel is a board-certified dermatologist specializing in clinical and cosmetic dermatology. She provides comprehensive care for various skin conditions, from common concerns like acne and eczema to specialized treatments for skin cancer and complex dermatological disorders.",
    image: "/Oracle/Oracle-29.jpg"
  },
  {
    id: 6,
    name: "Dr. Robert Kim",
    specialty: "Neurology",
    education: "MD, Northwestern University Feinberg School of Medicine",
    biography: "Dr. Kim is a neurologist with extensive experience in diagnosing and treating disorders of the nervous system. His practice encompasses a wide range of conditions, including headaches, seizures, multiple sclerosis, and neurodegenerative diseases, with a focus on improving patients' quality of life.",
    image: "/Oracle/Oracle-30.jpg"
  },
  {
    id: 7,
    name: "Dr. Amanda Martinez",
    specialty: "Obstetrics & Gynecology",
    education: "MD, University of Michigan Medical School",
    biography: "Dr. Martinez specializes in women's health, providing comprehensive obstetric and gynecological care. She is passionate about empowering women through education and preventive healthcare, supporting them through all stages of life from adolescence to menopause and beyond.",
    image: "/Oracle/Oracle-31.jpg"
  },
  {
    id: 8,
    name: "Dr. David Wilson",
    specialty: "Internal Medicine",
    education: "MD, Columbia University Vagelos College of Physicians and Surgeons",
    biography: "Dr. Wilson practices internal medicine with a focus on adult healthcare, preventive medicine, and management of chronic illnesses. His patient-centered approach emphasizes thorough evaluations and collaborative decision-making to develop effective treatment plans tailored to individual needs.",
    image: "/Oracle/Oracle-32.jpg"
  }
];

const Doctors = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Our Doctors"
        subtitle="Meet our team of experienced healthcare professionals dedicated to your wellbeing"
        backgroundImage="/Oracle/Oracle-33.jpg"
      />
      
      <section className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Expert <span className="gradient-text">Healthcare Team</span></h2>
            <p className="section-description">
              Our physicians combine extensive medical expertise with compassionate care to provide the highest quality healthcare services.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {doctors.map((doctor) => (
              <div 
                key={doctor.id}
                id={`doctor-${doctor.id}`} 
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={doctor.image} 
                    alt={doctor.name} 
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{doctor.name}</h3>
                  <p className="text-primary font-medium mb-3">{doctor.specialty}</p>
                  <p className="text-sm text-muted-foreground mb-4">{doctor.education}</p>
                  <p className="text-muted-foreground mb-5">{doctor.biography}</p>
                  <div className="flex space-x-3">
                    <a href="#" className="bg-gray-100 hover:bg-primary/10 p-2 rounded-full transition-colors">
                      <Facebook size={16} />
                    </a>
                    <a href="#" className="bg-gray-100 hover:bg-primary/10 p-2 rounded-full transition-colors">
                      <Twitter size={16} />
                    </a>
                    <a href="#" className="bg-gray-100 hover:bg-primary/10 p-2 rounded-full transition-colors">
                      <Linkedin size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Join Our Medical Team</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mb-8">
              Oracle Healthcare is always looking for talented healthcare professionals who are passionate about providing exceptional patient care. If you're interested in joining our team, please visit our careers page or contact our HR department.
            </p>
            <a 
              href="#" 
              className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors"
            >
              Learn About Career Opportunities
              <svg className="w-5 h-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </a>
          </div>
        </div>
      </section>
      
      <CallToAction />
    </PageLayout>
  );
};

export default Doctors;
