import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Check, Award, Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import CallToAction from "@/components/home/CallToAction";

const About = () => {
  return (
    <PageLayout>
      <PageBanner
        title="About Us"
        subtitle="Learn more about Oracle Healthcare's mission, history, and commitment to exceptional healthcare."
        backgroundImage="/Oracle/Oracle-14.jpg"
      />
      
      {/* Our Story Section */}
      <section id="our-story" className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="/Oracle/Oracle-15.jpg"
                alt="Oracle Healthcare Building"
                className="rounded-2xl shadow-lg"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Our Story</h2>
              <p className="text-muted-foreground mb-5">
                Oracle Healthcare was established with a vision to provide accessible, high-quality healthcare to the community. We are a Multi-Specialty Medical Centre based in Kericho town in Kericho County, conveniently located at the heart of the town along the main highway.
              </p>
              <p className="text-muted-foreground mb-5">
                Our journey has been marked by a commitment to excellence, continuous improvement, and a patient-centered approach to care. Through decades of service, we have expanded our facilities, integrated advanced medical technologies, and brought together a team of exceptional healthcare professionals.
              </p>
              <p className="text-muted-foreground">
                Today, Oracle Healthcare stands as a trusted healthcare provider, known for its comprehensive services, compassionate care, and unwavering dedication to improving the health and wellbeing of our community. We take pride in our highly qualified professionals who deliver our mission every day.
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Mission Section */}
      <section id="mission" className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our <span className="gradient-text">Mission</span></h2>
            <p className="section-description">
              We are guided by a commitment to excellence in healthcare delivery, focusing on patient wellbeing and community health.
            </p>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 md:p-12 max-w-4xl mx-auto">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Vision</h3>
                <p className="text-lg">
                  To be the leading healthcare provider known for excellence in patient care, advanced medical solutions, and positive community impact.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-4">Mission Statement</h3>
                <p className="text-lg">
                  Our mission is to provide exceptional, compassionate healthcare services that improve the quality of life for our patients and contribute to the wellbeing of our community. We are committed to delivering personalized care that addresses the unique needs of each individual, embracing innovation in medical practices, and fostering an environment of respect, integrity, and professionalism.
                </p>
              </div>
              
              <div>
                <h3 className="text-2xl font-semibold mb-4">Core Values</h3>
                <ul className="space-y-3">
                  {[
                    "Excellence in healthcare delivery and patient outcomes",
                    "Compassion and respect for every individual",
                    "Integrity and ethical practice in all interactions",
                    "Innovation and continuous improvement in medical care",
                    "Collaboration and teamwork among healthcare professionals",
                    "Accessibility and inclusivity in healthcare services"
                  ].map((value, index) => (
                    <li key={index} className="flex items-start">
                      <Check className="text-primary mr-3 mt-1 flex-shrink-0" />
                      <span>{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Our Team Section */}
      <section id="team" className="section-padding bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our <span className="gradient-text">Team</span></h2>
            <p className="section-description">
              Meet our dedicated team of healthcare professionals committed to providing you with exceptional care.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Dr. David Wilson",
                role: "Medical Director",
                bio: "Dr. Wilson brings over 20 years of experience in healthcare management and clinical practice.",
                image: "/Oracle/Oracle-16.jpg"
              },
              {
                name: "Dr. Lisa Chang",
                role: "Chief Medical Officer",
                bio: "With expertise in internal medicine, Dr. Chang leads our clinical operations and quality improvement initiatives.",
                image: "/Oracle/Oracle-17.jpg"
              },
              {
                name: "Dr. James Martinez",
                role: "Head of Specialty Services",
                bio: "Dr. Martinez oversees our specialist departments, ensuring coordinated and comprehensive care for complex conditions.",
                image: "/Oracle/Oracle-18.jpg"
              },
              {
                name: "Sarah Thompson",
                role: "Director of Nursing",
                bio: "Sarah leads our nursing team with a focus on patient-centered care and clinical excellence.",
                image: "/Oracle/Oracle-19.jpg"
              },
              {
                name: "Dr. Robert Kim",
                role: "Head of Pediatrics",
                bio: "Specializing in pediatric care, Dr. Kim is dedicated to the health and wellbeing of our youngest patients.",
                image: "/Oracle/Oracle-20.jpg"
              },
              {
                name: "Dr. Emily Johnson",
                role: "Director of Preventive Medicine",
                bio: "Dr. Johnson focuses on preventive healthcare strategies and community wellness initiatives.",
                image: "/Oracle/Oracle-21.jpg"
              }
            ].map((member, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button asChild size="lg" className="rounded-full font-medium">
              <Link to="/doctors">
                Meet All Doctors <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
      
      {/* Achievements Section */}
      <section className="section-padding bg-gradient-to-b from-medical-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Our <span className="gradient-text">Achievements</span></h2>
            <p className="section-description">
              Recognized for excellence in healthcare delivery and community service.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Award className="h-12 w-12 text-primary" />,
                title: "Excellence in Healthcare",
                description: "Awarded the National Quality Healthcare Award for three consecutive years (2020-2022), recognizing our commitment to patient safety and care quality."
              },
              {
                icon: <Heart className="h-12 w-12 text-primary" />,
                title: "Patient Satisfaction",
                description: "Achieved a 95% patient satisfaction rate, reflecting our dedication to compassionate, patient-centered care and service excellence."
              },
              {
                icon: <Check className="h-12 w-12 text-primary" />,
                title: "Accreditation",
                description: "Fully accredited by the Healthcare Commission with special recognition for our innovative approaches to integrated healthcare delivery."
              }
            ].map((achievement, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100 hover:border-primary/20 transition-all duration-300"
              >
                <div className="bg-primary/10 rounded-full p-4 inline-flex mb-5">
                  {achievement.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{achievement.title}</h3>
                <p className="text-muted-foreground">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <CallToAction />
    </PageLayout>
  );
};

export default About;
