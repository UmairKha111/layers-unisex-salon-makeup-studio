import { MapPin, Phone, Instagram, Clock, Sparkles, MapPinned, ExternalLink, Heart } from "lucide-react";
import { SALON_INFO, INSTAGRAM_POSTS_MOCK } from "../data";

interface FooterProps {
  onScrollToSection: (sectionId: string) => void;
}

export default function Footer({ onScrollToSection }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="app-footer" className="bg-[#0a0a0a] text-[#e5e5e5]/50 font-sans border-t border-white/10">
      
      {/* Top Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* Column 1: Brand & Bio (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center space-x-2 text-left">
            <div className="bg-[#c5a059]/10 border border-[#c5a059]/30 p-2 rounded-full text-[#c5a059]">
              <Sparkles className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold tracking-widest text-white">
                LAYERS
              </h2>
              <p className="text-[9px] font-mono tracking-[0.2em] text-[#c5a059] font-semibold uppercase">
                Unisex Salon & Studio
              </p>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-[#e5e5e5]/70 leading-relaxed font-light">
            Luxury Makeup & Hair Salon centered in Lucknow. We design exquisite hair makeovers, custom nail trends, 
            glowing skin rituals, and professional outstation bridal services directly catering to your event venues.
          </p>

          <div className="space-y-2.5 pt-2">
            <a
              id="footer-phone"
              href={`tel:${SALON_INFO.phone.replace(/\s+/g, '')}`}
              className="flex items-center gap-3 text-[#e5e5e5]/80 hover:text-[#c5a059] text-xs sm:text-sm transition-colors font-sans uppercase tracking-wider"
            >
              <Phone className="h-4 w-4 text-[#c5a059]" />
              <span>+91 {SALON_INFO.phone}</span>
            </a>

            <div className="flex items-start gap-3 text-[#e5e5e5]/80 text-xs sm:text-sm leading-tight font-light">
              <MapPin className="h-4 w-4 text-[#c5a059] mt-0.5 flex-shrink-0" />
              <span>Sector 14, Indira Nagar, Lucknow, sec14 Lucknow</span>
            </div>
          </div>
        </div>

        {/* Column 2: Hours & Links (3 cols) */}
        <div className="lg:col-span-3 space-y-6">
          <div>
            <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#c5a059] font-bold">
              Business Hours
            </h4>
            <div className="h-[1px] w-12 bg-[#c5a059]/40 mt-1.5" />
          </div>

          <div className="space-y-3 font-sans text-xs text-[#e5e5e5]/70">
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-[#c5a059]" />
              <div>
                <p className="text-white font-sans font-semibold">Active Salon Timings:</p>
                <p className="text-[#e5e5e5]/50 text-[11px] mt-0.5">Open All 7 Days of Week</p>
                <p className="text-[#c5a059] font-bold text-[11px] mt-0.5 uppercase tracking-wider">10:00 AM — 08:30 PM</p>
              </div>
            </div>

            <div className="bg-white/[0.02] border border-white/5 p-3 rounded-sm text-[10px] leading-relaxed text-[#e5e5e5]/50 font-light">
              ⚡ Outstation and venue styling are prior-scheduled. Inquire via WhatsApp for custom bookings.
            </div>
          </div>
        </div>

        {/* Column 3: Instagram Highlights Feed (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <div>
            <h4 className="text-[10px] font-sans uppercase tracking-[0.2em] text-[#c5a059] font-bold">
              Instagram Showcase (@layers_unisexsalon)
            </h4>
            <div className="h-[1px] w-12 bg-[#c5a059]/40 mt-1.5" />
          </div>

          {/* Grid of mock handles */}
          <div className="grid grid-cols-4 gap-2">
            {INSTAGRAM_POSTS_MOCK.map((post) => (
              <a
                id={`footer-insta-item-${post.id}`}
                key={post.id}
                href={SALON_INFO.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square rounded-sm overflow-hidden border border-white/10 hover:border-[#c5a059] block"
              >
                <img
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
                  referrerPolicy="no-referrer"
                />
                
                {/* Likes Overlay on hover */}
                <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center text-center p-1">
                  <div className="flex items-center gap-1 text-[9px] text-pink-400 font-bold font-mono">
                    <Heart className="h-3 w-3 fill-current" />
                    <span>{post.likes}</span>
                  </div>
                  <span className="text-[8px] font-sans text-white/50 mt-1 uppercase tracking-widest block">{post.type}</span>
                </div>
              </a>
            ))}
          </div>

          <div className="pt-2">
            <a
              id="footer-maps-action"
              href={SALON_INFO.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center py-3 bg-[#0a0a0a] hover:bg-white/5 text-white rounded-sm border border-white/10 text-[10px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-2"
            >
              <MapPinned className="h-4 w-4 text-[#c5a059]" />
              <span>Locate Us on Google Maps</span>
              <ExternalLink className="h-3 w-3 text-white/30" />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom bar copyrights */}
      <div className="border-t border-white/5 bg-[#0a0a0a] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          
          <div className="text-[10px] font-sans uppercase tracking-widest text-[#e5e5e5]/30">
            © {currentYear} LAYERS UNISEX SALON & MAKEUP STUDIO. All Rights Reserved.
            <br className="sm:hidden" />
            <span className="hidden sm:inline font-sans mx-2">•</span>
            Indira Nagar Sec 14, Lucknow.
          </div>

          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[10px] uppercase font-sans tracking-widest">
            <button onClick={() => onScrollToSection("hero")} className="text-[#e5e5e5]/40 hover:text-[#c5a059] transition-colors cursor-pointer">
              Home
            </button>
            <span className="text-white/10">•</span>
            <button onClick={() => onScrollToSection("services")} className="text-[#e5e5e5]/40 hover:text-[#c5a059] transition-colors cursor-pointer">
              Services
            </button>
            <span className="text-white/10">•</span>
            <button onClick={() => onScrollToSection("why-us")} className="text-[#e5e5e5]/40 hover:text-[#c5a059] transition-colors cursor-pointer">
              Specialties
            </button>
            <span className="text-white/10">•</span>
            <button onClick={() => onScrollToSection("book")} className="text-[#e5e5e5]/40 hover:text-[#c5a059] transition-colors cursor-pointer">
              WhatsApp
            </button>
          </div>

        </div>
      </div>

    </footer>
  );
}
