import { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Highlights from "./components/Highlights";
import BookingForm from "./components/BookingForm";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import { MessageCircle, Phone, Sparkles } from "lucide-react";
import { SALON_INFO } from "./data";

export default function App() {
  const [activeSection, setActiveSection] = useState("hero");
  const [preselectedCategory, setPreselectedCategory] = useState<string | undefined>(undefined);
  const [preselectedService, setPreselectedService] = useState<string | undefined>(undefined);

  // Smooth scroll handler which finds specific element IDs
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      // Offset for fixed header
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  // Scroll spy to highlight current section in header
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "services", "why-us", "testimonials", "book"];
      const scrollPosition = window.scrollY + 120; // threshold offset

      for (const section of sections) {
        const element = document.getElementById(section === "why-us" ? "why-us" : section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // When a user selects a service in the Catalog grid, pre-populate form & scroll down instantly
  const handleSelectService = (categoryName: string, serviceName: string) => {
    setPreselectedCategory(categoryName);
    setPreselectedService(serviceName);
    handleScrollToSection("book");
  };

  const handleClearPreselection = () => {
    setPreselectedCategory(undefined);
    setPreselectedService(undefined);
  };

  return (
    <div id="salon-app-root" className="min-h-screen bg-[#0a0a0a] text-[#e5e5e5]/70 font-sans selection:bg-[#c5a059] selection:text-black antialiased overflow-x-hidden">
      
      {/* Premium Ambient Overlays */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-[#0a0a0a]/50 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-[#0a0a0a]/50 via-transparent to-transparent" />
      </div>

      {/* FIXED FLOATING NAVIGATION BAR */}
      <Header
        onScrollToSection={handleScrollToSection}
        activeSection={activeSection}
      />

      {/* PRIMARY VIEWS CONTAINER */}
      <main className="relative z-10">
        
        {/* HERO HEADER AREA */}
        <section id="hero">
          <Hero
            onScrollToBook={() => handleScrollToSection("book")}
            onScrollToServices={() => handleScrollToSection("services")}
          />
        </section>

        {/* CORE SERVICES TAB MENU */}
        <section id="services">
          <Services
            onSelectService={handleSelectService}
          />
        </section>

        {/* REASONS & SPECIALTIES */}
        <section id="why-us">
          <Highlights />
        </section>

        {/* TESTIMONIAL FEEDBACK */}
        <section id="testimonials">
          <Testimonials />
        </section>

        {/* WHATAPP INQUIRY & APPOINTMENT FORM */}
        <section id="book">
          <BookingForm
            preselectedCategory={preselectedCategory}
            preselectedService={preselectedService}
            onClearPreselection={handleClearPreselection}
          />
        </section>

      </main>

      {/* FOOTER BLOCK */}
      <Footer onScrollToSection={handleScrollToSection} />

      {/* LUXURY FLOATING WHATSAPP & CALL PILLS (BOTTOM-RIGHT) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end space-y-2.5">
        
        {/* Quick Help Toast Widget */}
        <div className="bg-[#0a0a0a]/95 backdrop-blur-md text-white border border-white/10 px-3.5 py-2 rounded-sm text-xs flex items-center gap-2.5 shadow-2xl animate-bounce hidden md:flex max-w-xs font-sans">
          <div className="bg-[#c5a059] p-1 rounded-sm text-black animate-pulse">
            <Sparkles className="h-3 w-3" />
          </div>
          <div>
            <p className="font-bold text-[10px] text-[#c5a059] uppercase tracking-wider">Outstation Wedding Special?</p>
            <p className="text-[9px] text-[#e5e5e5]/50 uppercase tracking-widest font-light mt-0.5">Custom quotation on WhatsApp</p>
          </div>
        </div>

        {/* Floating WhatsApp Action Orb */}
        <a
          id="floating-whatsapp-trigger"
          href={`https://wa.me/${SALON_INFO.whatsappFormatted}?text=${encodeURIComponent("Hello Layers! I am browsing your website and want to inquire about hair/makeup/nail beauty services in Indira Nagar.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 sm:p-4 rounded-sm shadow-2xl hover:-translate-y-0.5 transition-all duration-200 border border-white/10 flex items-center justify-center cursor-pointer group"
          title="Direct Chat on WhatsApp"
        >
          <MessageCircle className="h-5 w-5 fill-current animate-pulse text-white group-hover:scale-105" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-out text-[10px] uppercase tracking-widest font-bold whitespace-nowrap pl-0 group-hover:pl-2.5">
            WhatsApp
          </span>
        </a>

        {/* Floating Call Action Orb (Mobile Only) */}
        <a
          id="floating-call-trigger"
          href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`}
          className="sm:hidden bg-[#c5a059] hover:bg-[#b08e4f] text-black p-3.5 rounded-sm shadow-2xl transition-all flex items-center justify-center border border-white/10"
          title={`Call Customer Desk at ${SALON_INFO.phone}`}
        >
          <Phone className="h-5 w-5" />
        </a>
      </div>

    </div>
  );
}
