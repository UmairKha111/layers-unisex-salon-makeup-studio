import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { TESTIMONIALS } from "../data";
import { useState } from "react";

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="bg-[#0a0a0a] py-24 relative overflow-hidden border-t border-white/10">
      {/* Dynamic Background elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#c5a059]/5 rounded-full blur-3xl text-gold" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <p className="text-xs font-sans tracking-[0.3em] text-[#c5a059] uppercase">
            Client Words
          </p>
          <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-widest uppercase">
            Loved By Thousands in Lucknow
          </h2>
          <div className="h-[1px] w-20 bg-[#c5a059] mx-auto" />
          <p className="text-[#e5e5e5]/70 text-sm font-light">
            Read real feedback from local models, gorgeous brides, and regular clients who have chosen Layers Unisex Salon.
          </p>
        </div>

        {/* Carousel / Slider */}
        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/[0.02] border border-white/10 p-6 sm:p-10 rounded-sm shadow-xl space-y-6">
            
            {/* Big quote icon */}
            <div className="absolute -top-5 right-10 bg-[#c5a059]/10 p-4 rounded-sm border border-[#c5a059]/20 text-[#c5a059]">
              <Quote className="h-6 w-6 transform rotate-180" />
            </div>

            {/* Stars */}
            <div className="flex space-x-1">
              {Array.from({ length: TESTIMONIALS[activeIndex].rating }).map((_, idx) => (
                <Star key={idx} className="h-5 w-5 text-[#c5a059] fill-current" />
              ))}
            </div>

            {/* Testimonial text */}
            <blockquote className="text-[#e5e5e5] text-base sm:text-lg md:text-xl font-serif font-light italic leading-relaxed">
              "{TESTIMONIALS[activeIndex].text}"
            </blockquote>

            {/* Reviewer Meta */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between border-t border-white/10 pt-6 gap-3">
              <div>
                <h4 className="text-sm font-sans font-bold text-white uppercase tracking-wider">
                  {TESTIMONIALS[activeIndex].name}
                </h4>
                <p className="text-[#c5a059] text-xs font-sans mt-0.5 uppercase tracking-wide">
                  Verified Client • {TESTIMONIALS[activeIndex].serviceReceived}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-sans tracking-wider text-[#e5e5e5]/40">
                  via {TESTIMONIALS[activeIndex].source}
                </span>
                <span className="text-white/20 font-mono text-xs">•</span>
                <span className="text-[10px] uppercase font-sans tracking-wider text-[#e5e5e5]/40">
                  {TESTIMONIALS[activeIndex].date}
                </span>
              </div>
            </div>

            {/* Navigation buttons */}
            <div className="flex items-center justify-end space-x-2 pt-4">
              <button
                id="carousel-btn-prev"
                onClick={handlePrev}
                className="p-2.5 bg-[#0a0a0a] border border-white/10 hover:border-[#c5a059]/35 hover:bg-white/5 rounded-sm text-white/70 hover:text-[#c5a059] transition-all cursor-pointer"
                title="Previous testimonial"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                id="carousel-btn-next"
                onClick={handleNext}
                className="p-2.5 bg-[#0a0a0a] border border-white/10 hover:border-[#c5a059]/35 hover:bg-white/5 rounded-sm text-white/70 hover:text-[#c5a059] transition-all cursor-pointer"
                title="Next testimonial"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {TESTIMONIALS.map((_, idx) => (
              <button
                id={`carousel-dot-${idx}`}
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 rounded-sm transition-all duration-300 cursor-pointer ${
                  activeIndex === idx ? "w-8 bg-[#c5a059]" : "w-2 bg-white/15 hover:bg-white/30"
                }`}
                title={`Go to testimonial ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Micro Review Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16 pt-16 border-t border-white/10">
          <div className="text-center p-4">
            <h3 className="text-2xl font-serif text-[#c5a059] tracking-wider">4.9/5 ★</h3>
            <p className="text-[10px] text-[#e5e5e5]/40 font-sans mt-2 uppercase tracking-[0.2em] font-medium">Google Profile Rated</p>
          </div>
          <div className="text-center p-4">
            <h3 className="text-2xl font-serif text-white tracking-wider">3,870+</h3>
            <p className="text-[10px] text-[#e5e5e5]/40 font-sans mt-2 uppercase tracking-[0.2em] font-medium">Instagram Followers</p>
          </div>
          <div className="text-center p-4">
            <h3 className="text-2xl font-serif text-white tracking-wider">310+</h3>
            <p className="text-[10px] text-[#e5e5e5]/40 font-sans mt-2 uppercase tracking-[0.2em] font-medium">Completed Brides</p>
          </div>
          <div className="text-center p-4">
            <h3 className="text-2xl font-serif text-white tracking-wider">100%</h3>
            <p className="text-[10px] text-[#e5e5e5]/40 font-sans mt-2 uppercase tracking-[0.2em] font-medium">Unisex Care Standard</p>
          </div>
        </div>

      </div>
    </section>
  );
}
