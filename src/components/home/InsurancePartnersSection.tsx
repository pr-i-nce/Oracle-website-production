
const insurancePartners = [
  {
    name: "CIC",
    logo: "https://www.cic.co.ke/assets/media/logomark-bg-white.svg"
  },
  {
    name: "AAR",
    logo: "https://www.aar-insurance.ke/assets/images/logo.png"
  },
  {
    name: "Resolution",
    logo: "https://resolution.co.ke/wp-content/uploads/2022/06/logo.png"
  },
  {
    name: "UAP",
    logo: "https://uapoldmutual.com/wp-content/themes/uap-old-mutual/images/logo.png" 
  },
  {
    name: "Sanlam",
    logo: "https://www.sanlam.com/images/logo.svg"
  },
  {
    name: "First Assurance",
    logo: "https://www.firstassurance.co.ke/wp-content/uploads/2019/06/first-assurance-logo.png"
  },
  {
    name: "Madison",
    logo: "https://madisongroup.co.ke/wp-content/uploads/2019/10/cropped-Madison-logo-02-1.png"
  },
  {
    name: "NHIF",
    logo: "https://www.nhif.or.ke/healthinsurance/img/logo.png"
  },
  {
    name: "Jubilee",
    logo: "https://www.jubileeinsurance.com/wp-content/themes/jubilee/assets/images/logo.svg"
  },
  {
    name: "Britam",
    logo: "https://www.britam.com/documents/20126/60053/britam-logo.png"
  }
];

const InsurancePartnersSection = () => {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Insurance <span className="gradient-text">Partners</span></h2>
          <p className="section-description max-w-3xl mx-auto">
            We work with leading insurance providers to ensure accessible healthcare for all patients. Our partnerships enable us to provide quality medical services while minimizing out-of-pocket expenses.
          </p>
        </div>
        
        <div className="bg-gray-50 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {insurancePartners.map((partner, index) => (
              <div 
                key={index}
                className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-center aspect-[4/3] hover:shadow-md transition-all group"
              >
                <div className="relative w-full h-full">
                  <img 
                    src={partner.logo} 
                    alt={`${partner.name} Insurance`}
                    className="object-contain w-full h-full opacity-80 group-hover:opacity-100 transition-opacity"
                    loading={index > 4 ? "lazy" : "eager"}
                    onError={(e) => {
                      // Fallback if image fails to load
                      const target = e.target as HTMLImageElement;
                      target.onerror = null;
                      target.src = "https://placeholder.svg"; // Using placeholder image
                    }}
                  />
                  <span className="absolute bottom-0 left-0 right-0 text-center text-sm font-medium text-gray-700 bg-white/90 py-1">
                    {partner.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsurancePartnersSection;
