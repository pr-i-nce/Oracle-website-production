
import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-medical-600 to-teal-600 text-white">
      <div className="container mx-auto px-4">
        <div className="md:flex items-center justify-between">
          <div className="mb-6 md:mb-0 md:mr-10">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4">Ready to Schedule Your Visit?</h2>
            <p className="text-white/90 text-lg">
              Contact us today to book an appointment with one of our healthcare professionals.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button asChild size="lg" variant="secondary" className="rounded-full bg-white text-primary hover:bg-white/90 hover:text-primary font-medium">
              <Link to="/contact">
                <Calendar className="mr-2 h-5 w-5" /> Schedule Appointment
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white/10 font-medium">
              <a href="tel:+12345678900">
                Call (123) 456-7890
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
