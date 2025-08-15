
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const TeleconsultSection = () => {
  return (
    <section className="py-16 bg-gradient-to-b from-medical-50 to-white">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">
                Request a Teleconsultation
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                Would you like to have a consultation over the phone? We're here to help you get the care you need from the comfort of your home.
              </p>
              <Button asChild size="lg" className="rounded-full">
                <a href="tel:+254784531098">
                  <Phone className="mr-2 h-5 w-5" />
                  Call (0784) 531-098
                </a>
              </Button>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 absolute inset-0"></div>
              <img 
                src="/Oracle/Oracle-9.jpg" 
                alt="Doctor on phone call" 
                className="relative z-10 rounded-2xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeleconsultSection;
