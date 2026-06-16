import { useState, useEffect } from "react";
import { Phone, Instagram, Menu, X, Sparkles, MapPin } from "lucide-react";
import { SALON_INFO } from "../data";

interface HeaderProps {
  onScrollToSection: (sectionId: string) => void;
  activeSection: string;
}

export default function Header({ onScrollToSection, activeSection }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "services", label: "Our Services" },
    { id: "why-us", label: "Specialties" },
    { id: "testimonials", label: "Client Love" },
    { id: "book", label: "WhatsApp Booking" }
  ];

  const handleNavItemClick = (id: string) => {
    onScrollToSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      id="app-header"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg border-b border-white/10 py-3"
          : "bg-gradient-to-b from-[#0a0a0a] via-[#0a0a0a]/60 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Name / Logo */}
        <button
          id="logo-button"
          onClick={() => handleNavItemClick("hero")}
          className="flex items-center space-x-2 text-left group"
        >
          <div className="bg-[#c5a059]/10 border border-[#c5a059]/35 p-2 rounded-full text-[#c5a059] group-hover:bg-[#c5a059]/20 transition-all">
            <Sparkles className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-serif font-bold tracking-widest text-white group-hover:text-[#c5a059] transition-colors leading-tight">
              LAYERS
            </h1>
            <p className="text-[9px] font-mono tracking-[0.25em] text-[#c5a059] font-semibold uppercase">
              Unisex Salon & Studio
            </p>
          </div>
        </button>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-1">
          {navItems.map((item) => (
            <button
              id={`nav-item-${item.id}`}
              key={item.id}
              onClick={() => handleNavItemClick(item.id)}
              className={`px-4 py-2 text-xs font-sans uppercase tracking-[0.15em] transition-all rounded-sm ${
                activeSection === item.id
                  ? "text-[#c5a059] bg-white/5 font-semibold"
                  : "text-[#e5e5e5]/80 hover:text-white hover:bg-white/[0.03]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Emergency / Action Buttons */}
        <div className="hidden sm:flex items-center space-x-3">
          {/* Instagram Button */}
          <a
            id="header-instagram-link"
            href={SALON_INFO.instagramLink}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 text-[#e5e5e5]/80 hover:text-white bg-[#0a0a0a] border border-white/10 hover:border-white/20 rounded-sm transition-all flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-sans"
            title="Follow on Instagram"
          >
            <Instagram className="h-4 w-4 text-[#c5a059]" />
            <span className="hidden lg:inline">@{SALON_INFO.instagramUsername}</span>
          </a>

          {/* Quick Call */}
          <a
            id="header-call-link"
            href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`}
            className="flex items-center gap-2 bg-[#c5a059] hover:bg-[#b08e4a] text-black font-sans font-bold text-[10px] uppercase tracking-[0.15em] px-5 py-3 rounded-sm shadow-lg transition-all"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>Call {SALON_INFO.phone}</span>
          </a>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="md:hidden flex items-center space-x-2">
          <a
            id="mobile-header-call"
            href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`}
            className="p-2.5 bg-[#c5a059] text-black rounded-sm hover:bg-[#b08e4a] transition-colors"
            title={`Call Salon at ${SALON_INFO.phone}`}
          >
            <Phone className="h-4 w-4" />
          </a>
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#e5e5e5]/80 hover:text-[#c5a059] hover:bg-white/5 rounded-sm border border-white/10 transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-dropdown-menu"
          className="md:hidden absolute top-full left-0 w-full bg-[#0a0a0a] border-b border-white/10 px-4 py-5 shadow-2xl space-y-4 animate-fadeIn"
        >
          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                id={`mobile-nav-${item.id}`}
                key={item.id}
                onClick={() => handleNavItemClick(item.id)}
                className={`py-3 px-4 text-left font-sans text-xs uppercase tracking-widest text-[#e5e5e5]/80 hover:text-white rounded-sm hover:bg-white/5 transition-all flex items-center justify-between ${
                  activeSection === item.id
                    ? "text-[#c5a059] bg-white/5 font-bold"
                    : ""
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[#c5a059] text-[10px] font-mono">→</span>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-white/5 space-y-3">
            <div className="flex items-center gap-2 text-[#e5e5e5]/60 text-[10px] uppercase tracking-widest px-2">
              <MapPin className="h-3.5 w-3.5 text-[#c5a059] flex-shrink-0" />
              <span>Indira Nagar, Lucknow</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <a
                id="mobile-drawer-instagram"
                href={SALON_INFO.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3 bg-[#0a0a0a] border border-white/10 text-white rounded-sm text-[10px] uppercase tracking-widest"
              >
                <Instagram className="h-4 w-4 text-[#c5a059]" />
                <span>Instagram</span>
              </a>
              <a
                id="mobile-drawer-call"
                href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 py-3 bg-[#c5a059] hover:bg-[#b08e4a] text-black font-bold rounded-sm text-[10px] uppercase tracking-widest"
              >
                <Phone className="h-4 w-4" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
