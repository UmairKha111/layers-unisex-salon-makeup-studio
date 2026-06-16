import { useState } from "react";
import { Scissors, Sparkles, Feather, ShieldCheck, ShoppingBag, ArrowUpRight, MessageSquareCode } from "lucide-react";
import { SERVICE_CATEGORIES, IMAGES } from "../data";
import { ServiceCategory, Service } from "../types";

interface ServicesProps {
  onSelectService: (categoryName: string, serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const [activeCategoryId, setActiveCategoryId] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Services", icon: Sparkles },
    ...SERVICE_CATEGORIES.map(cat => ({
      id: cat.id,
      label: cat.title.split(" & ")[0], // Shorter titles for tabs
      icon: cat.id === "makeup" ? Sparkles : cat.id === "hair" ? Scissors : cat.id === "nails" ? Feather : ShieldCheck
    }))
  ];

  const filteredCategories = activeCategoryId === "all"
    ? SERVICE_CATEGORIES
    : SERVICE_CATEGORIES.filter(cat => cat.id === activeCategoryId);

  return (
    <section id="services" className="bg-gradient-to-b from-[#0a0a0a] to-[#121212] py-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Text */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-sans tracking-[0.3em] text-[#c5a059] uppercase">
            Signature Menu
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-widest uppercase">
            Our Premium Unisex Services
          </h2>
          <div className="h-[1px] w-20 bg-[#c5a059] mx-auto" />
          <p className="text-[#e5e5e5]/80 text-sm sm:text-base leading-relaxed font-light">
            Choose from client-favorite global hair technologies, expert nail art, high-tech hydrafacials, 
            and premium on-venue bridal styling. Everything we do is customized to your distinctive style.
          </p>
        </div>

        {/* Tab Controls */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeCategoryId === tab.id;
            return (
              <button
                id={`tab-${tab.id}`}
                key={tab.id}
                onClick={() => setActiveCategoryId(tab.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-sm text-[10px] sm:text-xs font-sans uppercase tracking-widest transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? "bg-[#c5a059] text-black border-[#c5a059] font-bold shadow-lg"
                    : "bg-[#0a0a0a]/80 text-[#e5e5e5]/60 border-white/10 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? "text-black" : "text-[#c5a059]"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Services Showcase Cards */}
        <div className="space-y-16">
          {filteredCategories.map((category) => (
            <div
              id={`service-cat-${category.id}`}
              key={category.id}
              className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* Left Side: Category Banner card */}
              <div className="lg:col-span-5 space-y-4 bg-white/[0.02] border border-white/10 p-6 rounded-sm sticky top-24">
                <div className="aspect-[4/3] rounded-sm overflow-hidden group relative">
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md px-3.5 py-2.5 rounded-sm border border-white/10 flex items-center justify-between">
                    <span className="text-[9px] font-sans tracking-[0.15em] uppercase text-[#c5a059]">
                      Top Rated Category
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-[#c5a059] animate-pulse" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-serif text-white uppercase tracking-wider">
                    {category.title}
                  </h3>
                  <p className="text-[#e5e5e5]/70 text-xs sm:text-sm leading-relaxed font-light">
                    {category.description}
                  </p>
                </div>

                {/* Info Bullet */}
                <div className="bg-[#c5a059]/5 border border-[#c5a059]/10 rounded-sm p-3 flex gap-2.5">
                  <div className="bg-[#c5a059]/10 p-1.5 rounded-sm text-[#c5a059] h-fit">
                    <ShoppingBag className="h-4 w-4" />
                  </div>
                  <div>
                    <h5 className="text-xs font-semibold text-white tracking-wide">How to book or inquire?</h5>
                    <p className="text-[10px] text-[#e5e5e5]/60 leading-tight">
                      Simply tap 'Inquire' on any service. It will prepare a beautiful customized query template for our WhatsApp helpdesk!
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side: Services list */}
              <div className="lg:col-span-7 space-y-4">
                {category.services.map((service) => (
                  <div
                    id={`service-item-${service.id}`}
                    key={service.id}
                    className="group bg-[#0a0a0a] hover:bg-white/[0.02] border border-white/5 hover:border-[#c5a059]/25 p-5 sm:p-6 rounded-sm transition-all duration-300 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-2 max-w-lg">
                      <div className="flex flex-wrap items-center gap-2">
                        <h4 className="text-base font-serif tracking-wider text-white group-hover:text-[#c5a059] transition-colors uppercase">
                          {service.name}
                        </h4>
                        {service.popular && (
                          <span className="bg-[#c5a059]/10 text-[#c5a059] border border-[#c5a059]/20 text-[8px] font-sans px-2 py-0.5 rounded-sm uppercase tracking-widest">
                            ★ Client Picked
                          </span>
                        )}
                      </div>
                      <p className="text-[#e5e5e5]/60 text-xs sm:text-sm leading-relaxed font-light">
                        {service.description}
                      </p>
                    </div>

                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t sm:border-t-0 border-white/5 pt-3 sm:pt-0 gap-3">
                      <div className="text-left sm:text-right">
                        <p className="text-[8px] font-sans tracking-[0.18em] text-[#e5e5e5]/40 uppercase">Est. Starting</p>
                        <p className="text-sm font-semibold text-[#c5a059] font-mono tracking-wide">{service.price}</p>
                      </div>

                      <button
                        id={`btn-inquire-${service.id}`}
                        onClick={() => onSelectService(category.title, service.name)}
                        className="px-4 py-2 bg-transparent border border-white/10 hover:bg-[#c5a059] hover:text-black hover:border-[#c5a059] text-[#e5e5e5]/80 text-[10px] font-sans uppercase tracking-widest font-bold rounded-sm transition-all flex items-center gap-1 cursor-pointer"
                      >
                        <span>Inquire</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
