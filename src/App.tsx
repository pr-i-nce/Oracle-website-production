
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import Gallery from "./pages/Gallery";
import Associates from "./pages/Associates";

// Oracle Healthcare Service pages
import SpecialistConsultation from "./pages/services/SpecialistConsultation";
import Endoscopy from "./pages/services/Endoscopy";
import DayCareSurgery from "./pages/services/DayCareSurgery";
import GeneralConsultation from "./pages/services/GeneralConsultation";
import Laboratory from "./pages/services/Laboratory";
import Pharmacy from "./pages/services/Pharmacy";
import Radiology from "./pages/services/Radiology";
import NutritionWellness from "./pages/services/NutritionWellness";
import MentalHealth from "./pages/services/MentalHealth";
import OtherServices from "./pages/services/OtherServices";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/associates" element={<Associates />} />
          
          {/* Oracle Healthcare Service Routes */}
          <Route path="/services/specialist-consultation" element={<SpecialistConsultation />} />
          <Route path="/services/endoscopy" element={<Endoscopy />} />
          <Route path="/services/day-care-surgery" element={<DayCareSurgery />} />
          <Route path="/services/general-consultation" element={<GeneralConsultation />} />
          <Route path="/services/laboratory" element={<Laboratory />} />
          <Route path="/services/pharmacy" element={<Pharmacy />} />
          <Route path="/services/radiology" element={<Radiology />} />
          <Route path="/services/nutrition-wellness" element={<NutritionWellness />} />
          <Route path="/services/mental-health" element={<MentalHealth />} />
          <Route path="/services/other-services" element={<OtherServices />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
