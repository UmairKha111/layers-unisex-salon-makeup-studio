import { Truck, Sparkles, MapPin, MessageCircle, Heart, Star, Award } from "lucide-react";
import { HIGHLIGHTS, SALON_INFO } from "../data";

export default function Highlights() {
  const getIcon = (name: string) => {
    switch (name) {
      case "Truck":
        return <Truck className="h-5 w-5 text-[#c5a059]" />;
      case "Sparkles":
        return <Sparkles className="h-5 w-5 text-[#c5a059]" />;
      case "MapPin":
        return <MapPin className="h-5 w-5 text-[#c5a059]" />;
      case "MessageCircle":
        return <MessageCircle className="h-5 w-5 text-[#c5a059]" />;
      default:
        return <Sparkles className="h-5 w-5 text-[#c5a059]" />;
    }
  };

  return (
    <section id="why-us" className="bg-[#0a0a0a] py-24 relative border-t border-white/5">
      <div className="absolute top-0 right-0 w-64 h-64 bg-[#c5a059]/5 rounded-full blur-3xl text-[#c5a059]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs font-sans tracking-[0.3em] text-[#c5a059] uppercase">
              The Layers Difference
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-widest uppercase leading-tight">
              Why Lucknow Chooses Layers
            </h2>
            <p className="text-[#e5e5e5]/70 text-sm sm:text-base leading-relaxed font-light">
              We aren't just an ordinary hair studio. We are cross-disciplinary artists trained in the latest beauty standards.
              Whether you need to revive chemical-damaged hair in our Lucknow chair or request specialized outstation makeup artists
              for destination weddings across India—we carry premium products and flawless precision with us.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-4">
                <div className="bg-[#c5a059]/10 p-2.5 rounded-sm text-[#c5a059] mt-1 shrink-0">
                  <Star className="h-4 w-4 fill-current" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase">Outstation Professional Travel</h4>
                  <p className="text-xs text-[#e5e5e5]/60 leading-normal font-light">
                    Fully equipped salon vanity bags, premium airbrush setups, and expert hairdressers traveling to your location.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#c5a059]/10 p-2.5 rounded-sm text-[#c5a059] mt-1 shrink-0">
                  <Heart className="h-4 w-4 fill-current" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase">Unisex Grooming Lounge</h4>
                  <p className="text-xs text-[#e5e5e5]/60 leading-normal font-light">
                    Clean, sophisticated zones where male and female grooming, aesthetics, and treatment services get equal masterclass execution.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <a
                id="highlights-directions-btn"
                href={SALON_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 text-[10px] uppercase tracking-widest font-sans text-[#c5a059] hover:text-[#b08e4a] transition-all bg-[#0a0a0a] px-5 py-3 rounded-sm border border-white/10"
              >
                <span>Find us on Google maps</span>
                <span>→</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
            {HIGHLIGHTS.map((item, idx) => (
              <div
                id={`highlight-card-${idx}`}
                key={idx}
                className="bg-white/[0.02] border border-white/10 p-6 rounded-sm hover:border-[#c5a059]/30 transition-all duration-300 space-y-4 shadow-md"
              >
                <div className="bg-[#c5a059]/10 w-fit p-3 rounded-sm border border-[#c5a059]/20">
                  {getIcon(item.iconName)}
                </div>
                
                <div className="space-y-1.5">
                  <h3 className="text-sm font-serif tracking-widest text-white uppercase">
                    {item.title}
                  </h3>
                  <p className="text-[#e5e5e5]/60 text-xs leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>

        <div className="mt-16 bg-white/[0.01] border border-white/10 p-6 rounded-sm grid md:grid-cols-3 gap-6 text-center md:text-left items-center">
          <div className="flex flex-col sm:flex-row items-center gap-3 justify-center md:justify-start">
            <div className="bg-[#c5a059]/10 p-2.5 rounded-sm text-[#c5a059]">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <h5 className="text-xs uppercase tracking-widest font-bold text-white font-sans">Lucknow Top Rated</h5>
              <p className="text-[11px] text-[#e5e5e5]/50 font-light font-sans">Rated high-class in local reviews</p>
            </div>
          </div>
          <div>
            <h5 className="text-sm font-bold text-white tracking-widest uppercase font-sans">80907 17149</h5>
            <p className="text-[11px] text-[#e5e5e5]/50 font-light font-sans">Official WA customer support line</p>
          </div>
          <div className="text-center md:text-right">
            <span className="inline-block px-4 py-2 bg-transparent text-[#c5a059] text-[10px] uppercase tracking-widest font-bold font-sans border border-[#c5a059]/30 rounded-sm">
              Open 7 Days (10:00 AM - 8:30 PM)
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
