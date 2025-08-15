
import PageLayout from "@/components/layout/PageLayout";
import PageBanner from "@/components/common/PageBanner";
import ContactForm from "@/components/common/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import Map from "@/components/common/Map";

const Contact = () => {
  return (
    <PageLayout>
      <PageBanner
        title="Contact Us"
        subtitle="Get in touch with our team for appointments, inquiries, or feedback"
        backgroundImage="/Oracle/Oracle-24.jpg"
      />
      
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
              <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">Send Us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Fill out the form below to get in touch with our team. We'll respond to your inquiry as soon as possible.
              </p>
              <ContactForm />
            </div>
            
            {/* Contact Information */}
            <div className="flex flex-col justify-between">
              <div className="mb-8">
                <h2 className="text-2xl md:text-3xl font-display font-bold mb-6">Contact Information</h2>
                <p className="text-muted-foreground mb-8">
                  Visit our state-of-the-art medical facility in Kericho town, or reach out to us directly using the information below.
                </p>
                
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="bg-primary/10 rounded-full p-3 mr-4">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">Location</h3>
                      <p className="text-muted-foreground">Oracle Healthcare</p>
                      <p className="text-muted-foreground">Kenya Highlands Sacco Society Building</p>
                      <p className="text-muted-foreground">Kenyatta Road Opposite KCB Bank</p>
                      <p className="text-muted-foreground">Kericho, Kenya</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/10 rounded-full p-3 mr-4">
                      <Phone className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">Phone</h3>
                      <p className="text-muted-foreground">Main: +254745942180</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/10 rounded-full p-3 mr-4">
                      <Mail className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">Email</h3>
                      <p className="text-muted-foreground">info@oraclehealthcare.co.ke</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="bg-primary/10 rounded-full p-3 mr-4">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium mb-1">Hours of Operation</h3>
                      <p className="text-muted-foreground">Monday to Saturday: 8:00 AM - 6:00 PM</p>
                      <p className="text-muted-foreground">Sunday: Closed</p>
                      
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-gradient-to-br from-medical-50 to-teal-50 rounded-lg">
                <h3 className="text-xl font-medium mb-3">Contact Information</h3>
                <p className="mb-3">
                  Call us during our operating hours or visit our facility for medical consultation.
                </p>
                <a 
                  href="tel:+254745942180" 
                  className="text-xl font-semibold text-primary hover:underline"
                >
                  Phone: +254745942180
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="py-0">
        <div className="h-[500px] w-full">
          <Map location={{ lat: -1.3693119990267246, lng: 38.007741014754146 }} />
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className="section-padding bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="section-title">Frequently Asked <span className="gradient-text">Questions</span></h2>
            <p className="section-description">
              Find quick answers to common questions about our services, appointments, and policies.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                {
                  question: "How do I schedule an appointment?",
                  answer: "You can schedule an appointment by calling our office at +254745942180, using our online appointment booking system on our website, or visiting our reception desk during office hours."
                },
                {
                  question: "What insurance plans do you accept?",
                  answer: "We accept most major insurance plans including NHIF, AAR, Jubilee, CIC, Sanlam, UAP, Britam, Resolution, First Assurance, and Madison. Please contact our office to verify if we accept your specific plan."
                },
                {
                  question: "What should I bring to my first appointment?",
                  answer: "Please bring your photo ID, insurance card, list of current medications, medical records if available, and any referral forms if required by your insurance. Arriving 15 minutes early to complete paperwork is recommended."
                },
                {
                  question: "Do you offer telehealth services?",
                  answer: "Yes, we provide telehealth consultations for certain types of appointments. Please call our office to determine if your medical concern is appropriate for a telehealth visit."
                },
                {
                  question: "What is your cancellation policy?",
                  answer: "We request at least 24 hours' notice for appointment cancellations. Late cancellations or missed appointments may incur a fee. Please call our office as soon as possible if you need to reschedule."
                }
              ].map((faq, index) => (
                <div 
                  key={index}
                  className="bg-white rounded-lg p-6 shadow-sm border border-gray-100"
                >
                  <h3 className="text-xl font-semibold mb-3">{faq.question}</h3>
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Contact;
