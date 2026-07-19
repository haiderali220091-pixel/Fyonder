import React, { useState, useEffect } from "react";
import { ArrowDown, CalendarRange, Phone, ArrowUp, Building2, ShieldCheck, Mail, Users, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Import modular subcomponents
import Header from "./components/Header";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import WhyChooseUs from "./components/WhyChooseUs";
import ProcessSection from "./components/ProcessSection";
import StatsSection from "./components/StatsSection";
import TeamSection from "./components/TeamSection";
import TestimonialSection from "./components/TestimonialSection";
import BookingForm from "./components/BookingForm";
import FAQSection from "./components/FAQSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showModalBooking, setShowModalBooking] = useState(false);
  const [selectedModalService, setSelectedModalService] = useState("");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Simulated premium asset preloader
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1800); // 1.8 seconds preloader duration

    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Handler to open booking modal with a specific service pre-selected
  const openBookingWithService = (serviceName: string) => {
    setSelectedModalService(serviceName);
    setShowModalBooking(true);
  };

  // Handler to open booking modal for general consultation
  const openGeneralBooking = () => {
    setSelectedModalService("");
    setShowModalBooking(true);
  };

  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* 1. SITE PRELOADER */}
      <AnimatePresence>
        {loading && (
          <motion.div
            key="preloader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 bg-brand-deep z-50 flex flex-col justify-center items-center"
          >
            <div className="space-y-6 text-center px-4">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-navy to-brand-light flex items-center justify-center text-white mx-auto shadow-2xl"
              >
                <Building2 className="w-8 h-8 animate-pulse" />
              </motion.div>
              
              <div className="space-y-2">
                <motion.h1
                  initial={{ tracking: "0.05em", opacity: 0 }}
                  animate={{ tracking: "0.15em", opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="font-display font-bold text-2xl text-white tracking-widest uppercase"
                >
                  FYONDER
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="text-xs font-sans tracking-[0.2em] text-brand-light font-medium uppercase"
                >
                  PREMIUM REAL ESTATE ADVISORY
                </motion.p>
              </div>

              {/* Progress Indicator line */}
              <div className="w-32 h-0.5 bg-white/10 rounded-full mx-auto overflow-hidden">
                <motion.div
                  initial={{ left: "-100%" }}
                  animate={{ left: "100%" }}
                  transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                  className="w-1/2 h-full bg-brand-light rounded-full relative"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MAIN APPLICATION COMPONENT */}
      {!loading && (
        <div className="min-h-screen flex flex-col justify-between bg-white relative">
          
          {/* STICKY HEADER NAVIGATION */}
          <Header onOpenBooking={openGeneralBooking} />

          {/* MAIN SECTIONS PANEL */}
          <main className="flex-grow pt-[80px]">

            {/* A. HERO SECTION */}
            <section
              id="hero"
              className="relative min-h-[calc(100vh-80px)] flex items-center justify-center py-20 overflow-hidden bg-brand-deep"
            >
              {/* Background Luxury Estate image with premium overlays */}
              <div className="absolute inset-0 z-0">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
                  alt="Premium luxury real estate design"
                  className="w-full h-full object-cover opacity-35 transform scale-105 animate-pulse-slow"
                />
                {/* Dual linear gradients to maximize text readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-brand-deep via-brand-deep/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-brand-deep/90 via-brand-deep/40 to-transparent" />
              </div>

              {/* Grid map overlay dots */}
              <div className="absolute inset-0 opacity-5 bg-[radial-gradient(#ffffff_0.75px,transparent_0.75px)] [background-size:24px_24px] pointer-events-none" />

              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  
                  {/* Left Hero Block (Col 7) */}
                  <div className="lg:col-span-7 text-left space-y-6 sm:space-y-8">
                    
                    {/* Trust Tag */}
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-brand-light/15 border border-brand-light/25 text-brand-light backdrop-blur-sm">
                      <ShieldCheck className="w-4 h-4" />
                      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider">
                        Licensed Corporate Advisors
                      </span>
                    </div>

                    {/* Headline */}
                    <div className="space-y-4">
                      <h1 className="font-display font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
                        Building Your Future with <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-light to-white">
                          Trusted Real Estate Experts
                        </span>
                      </h1>
                      
                      {/* Subheading */}
                      <p className="font-sans font-medium text-sm sm:text-lg text-gray-300 leading-relaxed max-w-2xl">
                        Fyonder Properties provides professional real estate consulting, property buying assistance, selling services, investment guidance, and property management.
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 pt-2">
                      <button
                        onClick={() => handleScrollToSection("booking-section")}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-brand-light to-brand-navy hover:from-white hover:to-brand-light hover:text-brand-navy text-white px-8 py-4 rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                      >
                        <CalendarRange className="w-4.5 h-4.5" />
                        <span>Book Free Consultation</span>
                      </button>
                      
                      <button
                        onClick={() => handleScrollToSection("contact")}
                        className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-xl font-sans font-bold text-xs sm:text-sm tracking-wider uppercase backdrop-blur-sm transition-all duration-300"
                      >
                        <Mail className="w-4.5 h-4.5 text-brand-light" />
                        <span>Contact Us</span>
                      </button>
                    </div>

                    {/* Features checklist inside hero */}
                    <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10 max-w-lg">
                      <div>
                        <span className="block font-display font-bold text-lg sm:text-2xl text-white leading-none">100%</span>
                        <span className="text-[10px] text-gray-400 font-sans uppercase tracking-widest block mt-1.5">Discretion</span>
                      </div>
                      <div>
                        <span className="block font-display font-bold text-lg sm:text-2xl text-white leading-none">No List</span>
                        <span className="text-[10px] text-gray-400 font-sans uppercase tracking-widest block mt-1.5">Marketplace</span>
                      </div>
                      <div>
                        <span className="block font-display font-bold text-lg sm:text-2xl text-white leading-none">Custom</span>
                        <span className="text-[10px] text-gray-400 font-sans uppercase tracking-widest block mt-1.5">Portfolios</span>
                      </div>
                    </div>

                  </div>

                  {/* Right Hero Block: Elegant float abstract graphic (Col 5) */}
                  <div className="lg:col-span-5 hidden lg:block relative justify-self-center">
                    <div className="relative w-80 aspect-[3/4] bg-white/5 border border-white/10 rounded-3xl p-6 shadow-2xl backdrop-blur-md animate-float">
                      {/* Decorative elements */}
                      <div className="absolute top-4 left-4 text-white/20 font-bold font-display text-4xl">F</div>
                      <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-brand-light/20 rounded-full blur-2xl" />
                      
                      <div className="h-full flex flex-col justify-between items-start text-white">
                        <div className="space-y-2">
                          <span className="text-brand-light text-xs font-bold uppercase tracking-widest block">Core Advisory</span>
                          <h3 className="font-display font-extrabold text-xl tracking-tight leading-tight text-white">
                            Strategic Asset Curation
                          </h3>
                        </div>
                        
                        {/* Sample blueprint outline */}
                        <div className="w-full h-32 border border-white/10 rounded-xl relative overflow-hidden bg-brand-deep/50 p-3 space-y-1">
                          <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:10px_10px]" />
                          <span className="text-[9px] font-mono text-brand-light block">BUILDING PLAN v1.8</span>
                          <div className="w-full h-0.5 bg-brand-light/30 rounded-full relative" />
                          <div className="w-4/5 h-0.5 bg-brand-light/30 rounded-full relative" />
                          <div className="absolute bottom-3 right-3 p-1 rounded bg-brand-light/20 text-brand-light text-[8px] font-bold font-mono">OK</div>
                        </div>

                        <div className="space-y-1">
                          <p className="text-xs text-gray-300 leading-normal">
                            "Real estate portfolios must be planned with scientific rigor."
                          </p>
                          <span className="text-[10px] text-brand-light font-bold">— Fyonder Chambers</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Arrow down guide */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 opacity-60 hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleScrollToSection("about")}
                    className="p-2.5 rounded-full bg-white/5 text-white hover:bg-brand-light/20 border border-white/10 transition-colors"
                    aria-label="Scroll to About"
                  >
                    <ArrowDown className="w-4 h-4 animate-bounce" />
                  </button>
                </div>

              </div>
            </section>

            {/* B. ABOUT FYONDER SECTION */}
            <AboutSection />

            {/* C. OUR SERVICES SECTION */}
            <ServicesSection onOpenBookingWithService={openBookingWithService} />

            {/* D. WHY CHOOSE FYONDER SECTION */}
            <WhyChooseUs />

            {/* E. OUR PROCESS SECTION */}
            <ProcessSection />

            {/* F. STATISTICS SECTION */}
            <StatsSection />

            {/* G. OUR TEAM SECTION */}
            <TeamSection />

            {/* H. CLIENT TESTIMONIALS SECTION */}
            <TestimonialSection />

            {/* I. BOOK A CONSULTATION SECTION */}
            <section id="booking-section" className="py-24 bg-gradient-to-b from-brand-soft to-white scroll-mt-20">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                  
                  {/* Left text column (Col 5) */}
                  <div className="lg:col-span-5 space-y-6">
                    <span className="text-sm font-bold uppercase tracking-widest text-brand-light block">
                      SECURE A DATE
                    </span>
                    <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight leading-tight">
                      Schedule a Private Advisory Board Call
                    </h2>
                    <p className="text-gray-500 font-sans text-sm sm:text-base leading-relaxed">
                      Secure a direct 45-minute strategic advisory session with one of our senior partners. In this brief, we will review your localized market viability parameters, investment thresholds, and draft a prospective execution blueprint.
                    </p>
                    
                    <div className="space-y-4 pt-4 border-t border-gray-100">
                      <div className="flex gap-3 items-center text-sm font-sans text-brand-navy font-semibold">
                        <ShieldCheck className="w-5 h-5 text-brand-light" />
                        <span>Confidentiality Guaranteed (NDA Compliant)</span>
                      </div>
                      <div className="flex gap-3 items-center text-sm font-sans text-brand-navy font-semibold">
                        <Users className="w-5 h-5 text-brand-light" />
                        <span>Representing Individual and Corporate Portfolios</span>
                      </div>
                      <div className="flex gap-3 items-center text-sm font-sans text-brand-navy font-semibold">
                        <Sparkles className="w-5 h-5 text-brand-light" />
                        <span>Zero Initial Financial Obligation</span>
                      </div>
                    </div>
                  </div>

                  {/* Right form column (Col 7) */}
                  <div className="lg:col-span-7">
                    <BookingForm isEmbed={true} />
                  </div>

                </div>

              </div>
            </section>

            {/* J. FAQ SECTION */}
            <FAQSection />

            {/* K. CONTACT SECTION */}
            <ContactSection />

            {/* L. CALL TO ACTION SECTION */}
            <section className="py-20 bg-gradient-to-r from-brand-navy to-brand-deep text-white relative overflow-hidden">
              {/* Overlay graphics */}
              <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ffffff_0.75px,transparent_0.75px)] [background-size:24px_24px] pointer-events-none" />
              <div className="absolute -bottom-10 right-0 w-80 h-80 bg-brand-light/10 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-8">
                <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-brand-light">
                  SECURE MANDATE REPRESENTATION
                </span>
                
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight max-w-3xl mx-auto">
                  Let's Find the Right Property Solution Together
                </h2>
                
                <p className="text-gray-300 font-sans text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
                  Connect with our committee today to explore how Fyonder Properties can simplify, secure, and accelerate your premium asset operations.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
                  <button
                    onClick={() => handleScrollToSection("booking-section")}
                    className="flex items-center justify-center gap-2 bg-brand-light hover:bg-white hover:text-brand-navy text-white px-8 py-3.5 rounded-lg font-sans font-bold text-xs sm:text-sm tracking-wider uppercase shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
                  >
                    <CalendarRange className="w-4.5 h-4.5" />
                    <span>Book Consultation</span>
                  </button>
                  
                  <a
                    href="tel:+15551204000"
                    className="flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/40 text-white px-8 py-3.5 rounded-lg font-sans font-bold text-xs sm:text-sm tracking-wider uppercase backdrop-blur-sm transition-all duration-300"
                  >
                    <Phone className="w-4.5 h-4.5 text-brand-light" />
                    <span>Call Now</span>
                  </a>
                </div>
              </div>
            </section>

          </main>

          {/* FOOTER */}
          <Footer />

          {/* BACK-TO-TOP FLOATING TRIGGER */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 10 }}
                onClick={handleBackToTop}
                className="fixed bottom-6 right-6 z-40 p-3 rounded-xl bg-brand-navy hover:bg-brand-light text-white shadow-lg border border-white/10 hover:-translate-y-0.5 transition-all duration-300"
                aria-label="Back to Top"
              >
                <ArrowUp className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* M. GLOBAL CONSULTATION MODAL COVENANT */}
          <AnimatePresence>
            {showModalBooking && (
              <>
                {/* Backdrop overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.6 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setShowModalBooking(false)}
                  className="fixed inset-0 bg-brand-deep/85 z-50 backdrop-blur-sm"
                />

                {/* Floating Form container */}
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    className="relative max-w-xl w-full my-8 bg-white rounded-2xl shadow-2xl p-2"
                  >
                    {/* Close button */}
                    <button
                      onClick={() => setShowModalBooking(false)}
                      className="absolute top-6 right-6 p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-brand-navy z-10 transition-colors"
                      aria-label="Close"
                    >
                      <X className="w-5 h-5" />
                    </button>

                    {/* Embed BookingForm with preselected variables */}
                    <BookingForm
                      preselectedService={selectedModalService}
                      onSuccessClose={() => setShowModalBooking(false)}
                      isEmbed={false}
                    />
                  </motion.div>
                </div>
              </>
            )}
          </AnimatePresence>

        </div>
      )}
    </>
  );
}
