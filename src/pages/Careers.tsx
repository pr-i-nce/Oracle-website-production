
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import { Briefcase, Clock, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const careers = [
  {
    title: "Medical Officer",
    department: "Clinical Services",
    location: "Kitui, Kenya",
    type: "Full-time",
    description: "We are looking for a licensed Medical Officer to join our growing team. The ideal candidate will have excellent diagnostic and treatment skills, with a strong focus on patient care."
  },
  {
    title: "Registered Nurse",
    department: "Nursing",
    location: "Kitui, Kenya",
    type: "Full-time",
    description: "Join our nursing team to provide high-quality patient care in our inpatient and outpatient departments. Must have current nursing registration and excellent patient care skills."
  },
  {
    title: "Laboratory Technologist",
    department: "Laboratory",
    location: "Kitui, Kenya",
    type: "Full-time",
    description: "We seek a skilled Laboratory Technologist to perform diagnostic tests and procedures. The ideal candidate will have experience with a variety of laboratory equipment and testing methods."
  },
  {
    title: "Radiographer",
    department: "Imaging",
    location: "Kitui, Kenya",
    type: "Full-time",
    description: "We're looking for a qualified Radiographer to operate imaging equipment and work with patients to obtain quality diagnostic images. Experience with CT scans and X-rays required."
  },
];

const Careers = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Career Opportunities"
        subtitle="Join our team of dedicated healthcare professionals"
        backgroundImage="/Oracle/Oracle-23.jpg"
      />
      
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <div className="bg-primary/10 rounded-full p-4 inline-flex mb-5">
                <Briefcase className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Join Our Team</h2>
              <p className="text-lg text-muted-foreground">
                At Oracle Healthcare, we are always looking for talented and passionate healthcare professionals to join our team. We offer a supportive and collaborative work environment where you can grow your career while making a positive impact on our community's health.
              </p>
            </div>
            
            <div className="space-y-8 mb-16">
              <h3 className="text-2xl font-bold">Current Openings</h3>
              
              {careers.map((job, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm hover:border-primary/20 transition-all duration-300"
                >
                  <h3 className="text-xl font-bold mb-2">{job.title}</h3>
                  <div className="flex flex-wrap gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Briefcase size={16} className="mr-1" />
                      {job.department}
                    </div>
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-1" />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-1" />
                      {job.type}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{job.description}</p>
                  <Button variant="outline" className="text-primary border-primary hover:bg-primary/5">
                    Apply Now <ArrowRight size={16} className="ml-2" />
                  </Button>
                </div>
              ))}
            </div>
            
            <div className="bg-gray-50 rounded-xl p-8 border border-gray-100">
              <h3 className="text-2xl font-bold mb-4">Why Work With Us?</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold mb-1">Professional Development</h4>
                  <p className="text-muted-foreground">We invest in our staff through continuous education and training opportunities.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Supportive Environment</h4>
                  <p className="text-muted-foreground">Join a collaborative team that values your contributions and supports your growth.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Modern Facilities</h4>
                  <p className="text-muted-foreground">Work with state-of-the-art equipment and technologies in a modern healthcare setting.</p>
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Community Impact</h4>
                  <p className="text-muted-foreground">Make a meaningful difference in the health and wellbeing of our community.</p>
                </div>
              </div>
              
              <div className="mt-8">
                <p className="font-medium mb-4">
                  Don't see the right position for you? Send us your resume for future opportunities.
                </p>
                <Button asChild>
                  <Link to="/contact">
                    Contact HR Department <ArrowRight size={16} className="ml-2" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Careers;
