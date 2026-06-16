import { motion } from "motion/react";
import { ArrowRight, MapPin, Sparkles, MessageCircle, Instagram } from "lucide-react";
import { SALON_INFO, IMAGES } from "../data";

interface HeroProps {
  onScrollToBook: () => void;
  onScrollToServices: () => void;
}

export default function Hero({ onScrollToBook, onScrollToServices }: HeroProps) {
  return (
    <section id="hero-section" className="relative bg-[#0a0a0a] min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={IMAGES.hero}
          alt="Layers Unisex Salon Interior"
          className="w-full h-full object-cover object-center opacity-30 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#0a0a0a]/80 to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/50 to-transparent" />
      </div>

      {/* Decorative Warm Light Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-white/[0.02] rounded-full blur-3xl z-0" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Text Content */}
        <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
          {/* Tagline Badge */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-[#c5a059]/10 border border-[#c5a059]/25 px-4 py-2 rounded-sm text-[10px] text-[#c5a059] font-sans tracking-[0.3em] uppercase mx-auto lg:mx-0"
          >
            <Sparkles className="h-4 w-4 text-[#c5a059]" />
            <span>Lucknow's Premier Unisex Salon & Studio</span>
          </motion.div>

          {/* Main Titles */}
          <div className="space-y-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-serif tracking-[0.02em] text-white leading-[1.1] uppercase"
            >
              LAYERS <br className="hidden sm:inline" />
              <span className="italic text-[#c5a059] font-serif capitalize">
                unisex studio
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#e5e5e5]/80 font-sans text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed font-light"
            >
              Layers Unisex Salon & Makeup Studio specializes in signature 
              <strong className="text-[#c5a059] font-normal"> Global Hair Colors, Nanoplastia, Botox, Hair Treatments, Glowing Skin Hydrafacials, Premium Bridal HD Makeup,</strong> and custom
              <strong className="text-[#c5a059] font-normal"> Acrylic Gel Extensions.</strong> Experience high-fashion unisex styling directly in Indira Nagar sec14, Lucknow.
            </motion.p>
          </div>

          {/* Core USP Badges */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-3 max-w-xl mx-auto lg:mx-0"
          >
            <div className="bg-white/[0.03] border border-white/15 p-3 rounded-sm flex items-center space-x-2.5">
              <div className="h-2 w-2 rounded-full bg-[#c5a059] animate-pulse" />
              <div className="text-left">
                <p className="text-[9px] font-sans uppercase tracking-[0.15em] text-[#e5e5e5]/40 font-medium">Venue Bookings</p>
                <p className="text-xs font-semibold text-white tracking-wide">Outstation Travel</p>
              </div>
            </div>
            <div className="bg-white/[0.03] border border-white/15 p-3 rounded-sm flex items-center space-x-2.5">
              <div className="h-2 w-2 rounded-full bg-[#c5a059] animate-pulse" />
              <div className="text-left">
                <p className="text-[9px] font-sans uppercase tracking-[0.15em] text-[#e5e5e5]/40 font-medium">Instagram</p>
                <p className="text-xs font-semibold text-white tracking-wide">3,870+ Followers</p>
              </div>
            </div>
            <div className="bg-white/[0.03] border border-white/15 p-3 rounded-sm flex items-center space-x-2.5 col-span-2 sm:col-span-1">
              <div className="h-2 w-2 rounded-full bg-[#c5a059] animate-pulse" />
              <div className="text-left">
                <p className="text-[9px] font-sans uppercase tracking-[0.15em] text-[#e5e5e5]/40 font-medium">Location</p>
                <p className="text-xs font-semibold text-white tracking-wide">Lucknow Core</p>
              </div>
            </div>
          </motion.div>

          {/* Call to Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <button
              id="hero-booking-cta"
              onClick={onScrollToBook}
              className="w-full sm:w-auto px-8 py-4 bg-[#c5a059] hover:bg-[#b08e4a] text-black font-sans font-bold uppercase tracking-[0.18em] rounded-sm shadow-xl transition-all flex items-center justify-center gap-2 transform active:scale-95 text-[11px] cursor-pointer"
            >
              <MessageCircle className="h-4.5 w-4.5 fill-current" />
              <span>Inquire via WhatsApp</span>
            </button>
            <button
              id="hero-services-cta"
              onClick={onScrollToServices}
              className="w-full sm:w-auto px-8 py-4 bg-transparent hover:bg-white/[0.03] text-white font-sans font-bold uppercase tracking-[0.18em] rounded-sm border border-white/20 hover:border-[#c5a059]/30 transition-all flex items-center justify-center gap-2 text-[11px] cursor-pointer"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-3.5 w-3.5 text-[#c5a059] group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* Right column: Interactive Visual Showcase Badge / Mock Instagram Layout */}
        <div className="lg:col-span-5 h-full flex items-center justify-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative bg-gradient-to-b from-[#111111] to-[#0a0a0a] border border-white/10 p-5 rounded-sm shadow-2xl max-w-sm w-full"
          >
            {/* Logo Emblem Header */}
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div className="flex items-center space-x-3">
                <div className="h-10 w-10 rounded-full ring-2 ring-[#c5a059]/40 p-0.5 bg-[#0a0a0a] flex items-center justify-center font-bold font-serif text-[#c5a059] text-xl">
                  L
                </div>
                <div>
                  <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">layers_unisexsalon</h4>
                  <p className="text-[9px] text-[#e5e5e5]/40 font-sans uppercase tracking-widest flex items-center gap-1">
                    <MapPin className="h-3 w-3 text-[#c5a059]" />
                    Indira Nagar, Sec 14, Lucknow
                  </p>
                </div>
              </div>
              <a
                href={SALON_INFO.instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#e5e5e5]/50 hover:text-[#c5a059] transition-colors"
                title="View original Instagram page"
              >
                <Instagram className="h-5 w-5" />
              </a>
            </div>

            {/* Quick Bio Info Snippet */}
            <div className="py-4 space-y-2 text-xs">
              <p className="font-serif text-sm tracking-wide text-white uppercase">LAYERS UNISEX SALON & MAKEUP STUDIO</p>
              <div className="flex flex-wrap gap-1 text-[10px] text-[#c5a059] font-mono tracking-wider font-semibold">
                <span>#MAKEUP</span> • <span>#HAIR</span> • <span>#SKIN</span> • <span>#NAIL</span>
              </div>
              <p className="text-[#e5e5e5]/70 leading-relaxed font-light">
                ✨ Venue & Out station Bridal Makeup & Advance Hair Treatments available. Book your premium pamper session now.
              </p>
              <p className="text-[11px] font-mono text-[#c5a059] font-semibold tracking-wider">
                📞 CONTACT: +91 80907 17149
              </p>
            </div>

            {/* Micro Instagram Stats Grid */}
            <div className="grid grid-cols-3 gap-2 border-t border-b border-white/10 py-3 text-center my-1 bg-white/[0.02] rounded-sm">
              <div>
                <p className="text-sm font-bold text-white">318</p>
                <p className="text-[9px] text-[#e5e5e5]/40 uppercase tracking-widest font-sans font-bold">Posts</p>
              </div>
              <div>
                <p className="text-sm font-bold text-white">3,873</p>
                <p className="text-[9px] text-[#e5e5e5]/40 uppercase tracking-widest font-sans font-bold">Followers</p>
              </div>
              <div>
                <p className="text-sm font-bold text-white">1,439</p>
                <p className="text-[9px] text-[#e5e5e5]/40 uppercase tracking-widest font-sans font-bold">Following</p>
              </div>
            </div>

            {/* Quick Action in Card */}
            <div className="pt-4 flex justify-center">
              <a
                href={SALON_INFO.googleMapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center py-3 bg-[#0a0a0a] hover:bg-white/[0.04] text-[#c5a059] border border-[#c5a059]/20 hover:border-[#c5a059]/40 text-[10px] uppercase tracking-widest font-sans font-bold rounded-sm transition-all flex items-center justify-center gap-1.5"
              >
                <MapPin className="h-3.5 w-3.5 text-[#c5a059]" />
                <span>Get Directions (Sec-14)</span>
              </a>
            </div>
          </motion.div>

          {/* Elegant Absolute Badges floating behind/beside */}
          <div className="absolute -top-4 -right-2 bg-[#c5a059] text-black text-[9px] uppercase tracking-wider font-bold px-3 py-1.5 rounded-sm shadow-lg transform rotate-6 hidden sm:flex items-center gap-1.5">
            <Sparkles className="h-3.5 w-3.5" />
            <span>OUTSTATION EXPERT</span>
          </div>
        </div>
      </div>
    </section>
  );
}
