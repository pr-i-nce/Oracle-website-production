
import React, { useState, useMemo } from "react";
import { ArrowRight, Search, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router-dom";
import { navItems, NavItem } from "@/components/layout/navigation";

// flatten navItems for search
const flattenNav = (items: NavItem[]): NavItem[] =>
  items.reduce<NavItem[]>((all, i) => {
    all.push({ name: i.name, path: i.path });
    if (i.dropdown) all.push(...flattenNav(i.dropdown));
    return all;
  }, []);
const flatNav = flattenNav(navItems);

const stats = [
  { value: "4,500+", label: "Happy Patients" },
  { value: "12", label: "Special Clinics" },
  { value: "150+", label: "Services" },
  { value: "99.7%", label: "Success Rate" },
];

const HeroSection: React.FC = () => {
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const suggestions = useMemo(
    () =>
      q.length
        ? flatNav.filter((i) =>
            i.name.toLowerCase().includes(q.toLowerCase())
          )
        : [],
    [q]
  );

  return (
    <section className="relative bg-white overflow-hidden">
      {/* Curved background with gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-white pointer-events-none" aria-hidden="true">
        <svg
          className="absolute right-0 top-0 h-full w-full transform translate-x-1/2"
          viewBox="0 0 1440 800"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1440 0H0V800H1440V0Z"
            fill="url(#paint0_linear)"
            fillOpacity="0.1"
          />
          <defs>
            <linearGradient
              id="paint0_linear"
              x1="720"
              y1="0"
              x2="720"
              y2="800"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--primary)" />
              <stop offset="1" stopColor="var(--primary)" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto px-6 py-16 md:py-24 lg:py-28 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left column: text, search, CTAs, stats */}
        <div className="space-y-6 max-w-lg relative z-10">
          {/* Small badge */}
          <div className="inline-flex items-center px-3 py-1.5 bg-primary/10 text-primary text-xs font-semibold uppercase rounded-full">
            <span className="block w-2 h-2 rounded-full bg-primary mr-2"></span>
            Excellence in Healthcare
          </div>

          {/* Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold leading-tight text-gray-900">
            Advanced Medical Care{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              For Your Entire Family
            </span>
          </h1>

          {/* Sub-heading */}
          <p className="text-gray-800 text-lg md:text-xl font-medium">
            We blend cutting-edge technology with compassionate care to keep
            you and your loved ones healthy.
          </p>

          {/* Search */}
          <div className="relative">
            <div className="flex items-center h-14 bg-white rounded-full overflow-hidden ring-2 ring-gray-300 focus-within:ring-2 focus-within:ring-primary transition shadow-lg hover:shadow-xl">
              <div className="px-4 text-gray-600">
                <Search className="w-5 h-5" />
              </div>
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search doctors or services"
                className="flex-1 h-full px-2 text-base text-gray-900 bg-transparent focus:outline-none font-medium"
                aria-label="Search doctors or services"
              />
              <button
                onClick={() => suggestions[0] && navigate(suggestions[0].path)}
                className="h-full px-6 bg-primary text-white text-base font-semibold hover:bg-primary/90 transition"
              >
                Search
              </button>
            </div>

            {suggestions.length > 0 && (
              <ul className="absolute z-20 mt-2 w-full bg-white rounded-xl shadow-lg max-h-64 overflow-auto text-sm ring-1 ring-gray-200">
                {suggestions.slice(0, 7).map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.path}
                      onClick={() => setQ("")}
                      className="block px-5 py-3 hover:bg-primary/10 text-gray-800"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4 mt-6">
            <Button asChild size="lg" className="rounded-full font-semibold shadow-lg hover:shadow-xl">
              <Link to="/services" className="flex items-center">
                Our Services <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full font-semibold border-2 border-primary text-primary hover:bg-primary/10 shadow-md hover:shadow-lg"
            >
              <Link to="/contact">Schedule Visit</Link>
            </Button>
            
            {/* WhatsApp Button */}
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="rounded-full font-semibold bg-[#25D366] hover:bg-[#20BD5C] text-white shadow-lg hover:shadow-xl"
            >
              <a 
                href="https://wa.me/254784531098?text=Hello%20City%20Gate%20Medical%20Plaza,%20I%20would%20like%20to%20inquire%20about" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="w-5 h-5 mr-2"
                >
                  <path
                    fillRule="evenodd"
                    d="M21.1112,2.8956a11.9362,11.9362,0,0,0-20.1,11.36L.0056,23.9956l9.8766-2.59a11.89,11.89,0,0,0,5.6972,1.4493h.0049a12.0046,12.0046,0,0,0,5.5319-22.0493ZM12.58,21.9056h-.0039a9.8975,9.8975,0,0,1-5.0415-1.3824l-.36-.2139-3.7344.9795.9971-3.6408-.2354-.3745a9.8458,9.8458,0,1,1,8.3781,4.6321Z"
                  />
                  <path
                    fillRule="evenodd"
                    d="M18.3963,14.4766c-.3745-.1875-2.2167-1.0928-2.5599-1.2178s-.5932-.1875-.8427.1875-1.6915,1.4926-1.9971,1.7286-.5932.2813-1.1041.0938a6.5925,6.5925,0,0,1-2.0093-1.2319,7.73,7.73,0,0,1-1.39-1.7286c-.1464-.2497-.0157-.385.1094-.509.1094-.1094.2432-.2847.3651-.4272a1.6487,1.6487,0,0,0,.2432-.4077.445.445,0,0,0-.02-.4272c-.0615-.1245-.8427-2.0313-1.1563-2.7809-.3042-.7308-.6133-.6316-.8427-.6428-.2183-.0112-.4688-.0134-.7183-.0134a1.3721,1.3721,0,0,0-.9961.4639,4.1724,4.1724,0,0,0-1.3029,3.0944,7.2482,7.2482,0,0,0,1.5308,3.8737,16.1926,16.1926,0,0,0,6.2088,5.5626,20.845,20.845,0,0,0,2.0715.7651,4.9818,4.9818,0,0,0,2.2863.1425c.698-.1045,2.2167-.9062,2.5309-1.78s.3125-1.6241.2188-1.78-.3646-.2524-.7391-.44Z"
                  />
                </svg>
                Chat on WhatsApp
              </a>
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl py-4 px-3 text-center shadow-md border border-gray-200 hover:shadow-lg transition-shadow"
                >
                  <div className="text-2xl md:text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-gray-700 font-medium text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: image + mini-badge */}
        <div className="relative animate-scale-in">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl transform rotate-6 scale-105"></div>
          <img
            src="/Oracle/Oracle-1.jpg"
            alt="Doctor consulting with patient"
            className="w-full rounded-2xl shadow-xl object-cover relative z-10"
            loading="lazy"
          />
          <div className="absolute bottom-6 left-6 bg-white px-4 py-3 rounded-xl flex items-center text-sm font-medium shadow-lg z-20">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            Trusted Healthcare
          </div>
          
          {/* Emergency call button floating on image */}
          <div className="absolute top-6 right-6 z-20">
            <a
              href="tel:+254784531098"
              className="flex items-center bg-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all group"
            >
              <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center mr-2 animate-pulse">
                <Phone className="h-4 w-4 text-white" />
              </div>
              <span className="text-sm font-bold text-gray-800 group-hover:text-primary transition-colors">
                Emergency
              </span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Floating WhatsApp button */}
      <div className="fixed bottom-8 right-8 z-50">
        <a
          href="https://wa.me/254784531098?text=Hello%20City%20Gate%20Medical%20Plaza,%20I%20would%20like%20to%20inquire%20about"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-16 h-16 bg-[#25D366] rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300"
          aria-label="Chat on WhatsApp"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            className="w-8 h-8"
          >
            <path
              fillRule="evenodd"
              d="M21.1112,2.8956a11.9362,11.9362,0,0,0-20.1,11.36L.0056,23.9956l9.8766-2.59a11.89,11.89,0,0,0,5.6972,1.4493h.0049a12.0046,12.0046,0,0,0,5.5319-22.0493ZM12.58,21.9056h-.0039a9.8975,9.8975,0,0,1-5.0415-1.3824l-.36-.2139-3.7344.9795.9971-3.6408-.2354-.3745a9.8458,9.8458,0,1,1,8.3781,4.6321Z"
            />
            <path
              fillRule="evenodd"
              d="M18.3963,14.4766c-.3745-.1875-2.2167-1.0928-2.5599-1.2178s-.5932-.1875-.8427.1875-1.6915,1.4926-1.9971,1.7286-.5932.2813-1.1041.0938a6.5925,6.5925,0,0,1-2.0093-1.2319,7.73,7.73,0,0,1-1.39-1.7286c-.1464-.2497-.0157-.385.1094-.509.1094-.1094.2432-.2847.3651-.4272a1.6487,1.6487,0,0,0,.2432-.4077.445.445,0,0,0-.02-.4272c-.0615-.1245-.8427-2.0313-1.1563-2.7809-.3042-.7308-.6133-.6316-.8427-.6428-.2183-.0112-.4688-.0134-.7183-.0134a1.3721,1.3721,0,0,0-.9961.4639,4.1724,4.1724,0,0,0-1.3029,3.0944,7.2482,7.2482,0,0,0,1.5308,3.8737,16.1926,16.1926,0,0,0,6.2088,5.5626,20.845,20.845,0,0,0,2.0715.7651,4.9818,4.9818,0,0,0,2.2863.1425c.698-.1045,2.2167-.9062,2.5309-1.78s.3125-1.6241.2188-1.78-.3646-.2524-.7391-.44Z"
            />
          </svg>
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
