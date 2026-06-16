import React, { useState, useEffect } from "react";
import { MessageCircle, Calendar, Clock, Check, Info, User, Phone, Sparkles } from "lucide-react";
import { SERVICE_CATEGORIES, SALON_INFO } from "../data";
import { InquiryFormData } from "../types";

interface BookingFormProps {
  preselectedCategory?: string;
  preselectedService?: string;
  onClearPreselection?: () => void;
}

export default function BookingForm({
  preselectedCategory,
  preselectedService,
  onClearPreselection
}: BookingFormProps) {
  // Setup fields with sensible defaults
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: "",
    phoneNumber: "",
    selectedCategory: "makeup",
    selectedService: "HD Bridal Makeup",
    preferredDate: "",
    preferredTime: "11:00 AM - 1:00 PM (Morning)",
    notes: "",
    outstation: false
  });

  const [messageSent, setMessageSent] = useState(false);

  // Synchronize preselected fields if passed down from Services section
  useEffect(() => {
    if (preselectedCategory) {
      // Find matching category ID
      const cleanedCat = preselectedCategory.toLowerCase();
      let matchedCatId = "makeup";
      if (cleanedCat.includes("hair")) matchedCatId = "hair";
      else if (cleanedCat.includes("nail")) matchedCatId = "nails";
      else if (cleanedCat.includes("skin")) matchedCatId = "skin";

      // Find services for this category
      const targetCat = SERVICE_CATEGORIES.find(c => c.id === matchedCatId);
      const servicesForCat = targetCat ? targetCat.services : [];
      const matchedServiceName = preselectedService || (servicesForCat[0] ? servicesForCat[0].name : "");

      setFormData(prev => ({
        ...prev,
        selectedCategory: matchedCatId,
        selectedService: matchedServiceName
      }));
    }
  }, [preselectedCategory, preselectedService]);

  // Handle category change to update sub-services automatically
  const handleCategoryChange = (catId: string) => {
    const targetCat = SERVICE_CATEGORIES.find(c => c.id === catId);
    const firstService = targetCat && targetCat.services[0] ? targetCat.services[0].name : "";
    setFormData(prev => ({
      ...prev,
      selectedCategory: catId,
      selectedService: firstService
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.fullName || !formData.phoneNumber) {
      alert("Please fill in your Name and Phone Number so we can recognize you!");
      return;
    }

    // Assemble dynamic WhatsApp Message with fine spacing & emojis
    const currentCategory = SERVICE_CATEGORIES.find(c => c.id === formData.selectedCategory)?.title || "General Consultation";
    
    const textMessage = `✨ *APPOINTMENT INQUIRY* ✨
-----------------------------
👤 *Name:* ${formData.fullName}
📞 *Phone:* ${formData.phoneNumber}
💅 *Category:* ${currentCategory}
💆‍♀️ *Service:* ${formData.selectedService}
📅 *Preferred Date:* ${formData.preferredDate || "Not Specified"}
⏰ *Preferred Slot:* ${formData.preferredTime}
✈️ *Outstation Travel Needed?:* ${formData.outstation ? "Yes, Travel to Venue Please" : "No, At Lucknow Salon"}

💬 *Special Requests / Notes:*
"${formData.notes || "None. Just want to lock the slot!"}"

_Inquiry sent from Layers Unisex Salon website_
-----------------------------`;

    const encodedText = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/${SALON_INFO.whatsappFormatted}?text=${encodedText}`;

    // Redirect to remote WhatsApp window safely
    window.open(whatsappUrl, "_blank");
    setMessageSent(true);

    if (onClearPreselection) {
      onClearPreselection();
    }
  };

  // List of time slots
  const timeSlots = [
    "10:00 AM - 11:30 AM (Early Morning)",
    "11:30 AM - 1:00 PM (Morning)",
    "1:00 PM - 3:00 PM (Afternoon)",
    "3:00 PM - 5:30 PM (Late Afternoon)",
    "5:30 PM - 8:30 PM (Evening Session)"
  ];

  return (
    <section id="book" className="bg-[#0a0a0a] py-24 border-t border-b border-white/10 relative">
      <div className="absolute left-10 bottom-10 w-96 h-96 bg-[#c5a059]/5 rounded-full blur-3xl z-0" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block: Info & Instructions */}
          <div className="lg:col-span-5 space-y-6 lg:pr-6">
            <p className="text-xs font-sans tracking-[0.3em] text-[#c5a059] uppercase">
              Schedule Your Pamper
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif text-white tracking-widest uppercase leading-tight">
              Book a Premium Session via WhatsApp
            </h2>
            <p className="text-[#e5e5e5]/70 text-sm sm:text-base leading-relaxed font-light">
              We leverage your daily WhatsApp and secure contacts to process bookings without sign-ups or credentials. 
              Fill in your preferred times, click book, and our front desk at Sector-14 Indira Nagar will lock your seat instantly!
            </p>

            <div className="space-y-4">
              <div className="flex gap-4">
                <div className="bg-[#c5a059]/10 p-2 text-[#c5a059] rounded-sm h-fit">
                  <Check className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase">No Booking Fee upfront</h4>
                  <p className="text-xs text-[#e5e5e5]/60 font-light">All prices and treatment options are discussed transparently with zero surprise extra charges.</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-[#c5a059]/10 p-2 text-[#c5a059] rounded-sm h-fit">
                  <Clock className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white tracking-wide uppercase">Travel to Venue Ready</h4>
                  <p className="text-xs text-[#e5e5e5]/60 font-light">Planning a wedding in Kanpur, Gorakhpur, or outer Lucknow? Simply check 'Request Outstation Travel' below!</p>
                </div>
              </div>
            </div>

            {/* Micro warning */}
            <div className="bg-white/[0.01] border border-white/10 p-4 rounded-sm flex gap-3 text-xs text-[#e5e5e5]/60">
              <Info className="h-4 w-4 text-[#c5a059] flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-semibold text-white uppercase tracking-wider">Quick Note</p>
                <p className="mt-0.5 font-light">We respond within 15 mins during active hours (10 AM to 8:30 PM).</p>
              </div>
            </div>
          </div>

          {/* Right Block: Dynamic Form */}
          <div className="lg:col-span-7">
            <form
              id="booking-inquiry-form"
              onSubmit={handleSubmit}
              className="bg-white/[0.02] border border-white/10 p-6 sm:p-8 rounded-sm shadow-xl space-y-6"
            >
              <div className="border-b border-white/5 pb-4">
                <h3 className="text-lg font-serif tracking-widest text-white uppercase flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#c5a059]" />
                  <span>Reserve an Appointment</span>
                </h3>
                <p className="text-[#e5e5e5]/40 text-xs mt-1 uppercase tracking-wider">
                  Submit details to generate your customized WhatsApp message.
                </p>
              </div>

              {/* Grid 1: Full name and phone */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="fullName" className="block text-[9px] font-sans text-[#e5e5e5]/60 font-bold uppercase tracking-[0.2em]">
                    Full Name <span className="text-[#c5a059]">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-4.5 w-4.5 text-[#e5e5e5]/40" />
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="e.g. Aditi Sharma"
                      required
                      className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/20 text-white rounded-sm pl-10 pr-4 py-2.5 text-sm transition-colors outline-none font-light"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="phoneNumber" className="block text-[9px] font-sans text-[#e5e5e5]/60 font-bold uppercase tracking-[0.2em]">
                    Phone Number <span className="text-[#c5a059]">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 h-4.5 w-4.5 text-[#e5e5e5]/40" />
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      placeholder="e.g. 80907 17149"
                      required
                      className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/20 text-white rounded-sm pl-10 pr-4 py-2.5 text-sm transition-colors outline-none font-light"
                    />
                  </div>
                </div>
              </div>

              {/* Grid 2: Categories and services */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="selectedCategory" className="block text-[9px] font-sans text-[#e5e5e5]/60 font-bold uppercase tracking-[0.2em]">
                    Service Category
                  </label>
                  <select
                    id="selectedCategory"
                    name="selectedCategory"
                    value={formData.selectedCategory}
                    onChange={(e) => {
                      handleInputChange(e);
                      handleCategoryChange(e.target.value);
                    }}
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/20 text-white rounded-sm px-4 py-2.5 text-sm transition-colors outline-none cursor-pointer font-light"
                  >
                    {SERVICE_CATEGORIES.map(category => (
                      <option key={category.id} value={category.id} className="bg-[#0a0a0a] text-white">
                        {category.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="selectedService" className="block text-[9px] font-sans text-[#e5e5e5]/60 font-bold uppercase tracking-[0.2em]">
                    Select Specific Service
                  </label>
                  <select
                    id="selectedService"
                    name="selectedService"
                    value={formData.selectedService}
                    onChange={handleInputChange}
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/20 text-white rounded-sm px-4 py-2.5 text-sm transition-colors outline-none cursor-pointer font-light"
                  >
                    {SERVICE_CATEGORIES.find(c => c.id === formData.selectedCategory)
                      ?.services.map(srv => (
                        <option key={srv.id} value={srv.name} className="bg-[#0a0a0a] text-white">
                          {srv.name} ({srv.price})
                        </option>
                      ))}
                  </select>
                </div>
              </div>

              {/* Grid 3: Prefer Date & Prefer Time */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label htmlFor="preferredDate" className="block text-[9px] font-sans text-[#e5e5e5]/60 font-bold uppercase tracking-[0.2em] flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#c5a059]" />
                    <span>Preferred Date</span>
                  </label>
                  <input
                    type="date"
                    id="preferredDate"
                    name="preferredDate"
                    value={formData.preferredDate}
                    onChange={handleInputChange}
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/20 text-white rounded-sm px-4 py-2.5 text-sm transition-colors outline-none cursor-pointer font-light"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="preferredTime" className="block text-[9px] font-sans text-[#e5e5e5]/60 font-bold uppercase tracking-[0.2em] flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-[#c5a059]" />
                    <span>Time Slot Block</span>
                  </label>
                  <select
                    id="preferredTime"
                    name="preferredTime"
                    value={formData.preferredTime}
                    onChange={handleInputChange}
                    className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/20 text-white rounded-sm px-4 py-2.5 text-sm transition-colors outline-none cursor-pointer font-light"
                  >
                    {timeSlots.map((slot, idx) => (
                      <option key={idx} value={slot} className="bg-[#0a0a0a] text-white">
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Checkbox for Venue/Outstation Travel */}
              <div className="bg-[#0a0a0a] border border-white/5 p-4 rounded-sm">
                <label className="flex items-start gap-4 cursor-pointer">
                  <input
                    type="checkbox"
                    id="outstation"
                    name="outstation"
                    checked={formData.outstation}
                    onChange={handleCheckboxChange}
                    className="mt-1 accent-[#c5a059] h-4 w-4 bg-[#0a0a0a] border-white/10 rounded checked:bg-[#c5a059]"
                  />
                  <div className="text-left">
                    <span className="text-[10px] font-bold text-[#c5a059] uppercase tracking-[0.15em]">
                      Request Outstation Travel / Venue Makeup
                    </span>
                    <p className="text-[11px] text-[#e5e5e5]/50 leading-normal mt-0.5 font-light">
                      Check this if you want our artists to travel to your wedding venue or out-of-station location for hair treatments and bridal sessions.
                    </p>
                  </div>
                </label>
              </div>

              {/* Special Requests */}
              <div className="space-y-2">
                <label htmlFor="notes" className="block text-[9px] font-sans text-[#e5e5e5]/60 font-bold uppercase tracking-[0.2em]">
                  Special Requests / Inquiries
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  rows={2}
                  placeholder="e.g. Saree draping options, pricing for 4 bridesmaids, or global shades query..."
                  className="w-full bg-[#0a0a0a] border border-white/10 focus:border-[#c5a059] focus:ring-1 focus:ring-[#c5a059]/20 text-white rounded-sm px-4 py-2.5 text-sm transition-colors outline-none resize-none font-light"
                />
              </div>

              {/* Buttons */}
              <div className="space-y-3">
                <button
                  id="submit-booking-to-whatsapp"
                  type="submit"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold uppercase tracking-[0.2em] text-[11px] rounded-sm shadow-xl transition-all flex items-center justify-center gap-2 transform active:scale-95 cursor-pointer"
                >
                  <MessageCircle className="h-5 w-5 fill-current" />
                  <span>Send Booking to WhatsApp Desk</span>
                </button>

                {messageSent && (
                  <p className="text-[11px] text-emerald-400 text-center font-mono animate-pulse uppercase tracking-wider">
                    ✓ WhatsApp opened! Chat with us to lock your slot.
                  </p>
                )}
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}
