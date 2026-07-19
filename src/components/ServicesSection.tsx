import React, { useState } from "react";
import { 
  Home, 
  TrendingUp, 
  Briefcase, 
  SearchCode, 
  ShieldCheck, 
  Building2, 
  Building, 
  KeyRound, 
  FileCheck2, 
  CreditCard,
  ArrowUpRight,
  X,
  CheckCircle2,
  CalendarRange
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES_DATA } from "../data";
import { Service } from "../types";

// Icon mapping dictionary
const IconMap: Record<string, React.ComponentType<any>> = {
  Home,
  TrendingUp,
  Briefcase,
  SearchCode,
  ShieldAlert: ShieldCheck, // mapped to ShieldCheck for premium styling
  Building2,
  Building,
  KeyRound,
  FileCheck2,
  CreditCard
};

interface ServicesSectionProps {
  onOpenBookingWithService: (serviceName: string) => void;
}

export default function ServicesSection({ onOpenBookingWithService }: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section id="services" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-light">
            OUR SPECIALIZED SERVICES
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight leading-tight mt-2 mb-4">
            Flawless Real Estate Consulting Crafted for Selective Clients
          </h2>
          <p className="text-gray-500 font-sans text-sm sm:text-base">
            Fyonder Properties is a dedicated elite consulting advisory. We provide bespoke strategic solutions across acquisition, marketing, legal support, and capital placement—not mass-market listings.
          </p>
        </div>

        {/* Services Grid (10 items) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => {
            const IconComponent = IconMap[service.icon] || Home;
            return (
              <motion.div
                key={service.id}
                whileHover={{ y: -6, boxShadow: "0 10px 30px -10px rgba(24, 78, 119, 0.15)" }}
                className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-brand-light/30 transition-all duration-300 flex flex-col justify-between shadow-sm relative group"
              >
                <div>
                  {/* Icon Frame */}
                  <div className="w-12 h-12 rounded-xl bg-brand-soft text-brand-navy flex items-center justify-center mb-6 group-hover:bg-brand-light group-hover:text-white transition-colors duration-300">
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="font-display font-bold text-lg text-brand-navy mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 font-sans text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedService(service)}
                  className="flex items-center gap-1.5 font-sans font-semibold text-xs tracking-wider uppercase text-brand-navy hover:text-brand-light transition-colors mt-auto self-start group/btn"
                >
                  <span>Learn More</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Learn More Interactive Modal */}
      <AnimatePresence>
        {selectedService && (
          <>
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-brand-deep/80 z-50 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-8"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-brand-navy transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Header */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-soft text-brand-navy flex items-center justify-center">
                    {(() => {
                      const IconComponent = IconMap[selectedService.icon] || Home;
                      return <IconComponent className="w-8 h-8" />;
                    })()}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-brand-light block">
                      Specialized Advisory
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-navy">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="space-y-6">
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">Service Overview</h4>
                    <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                      {selectedService.longDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Key Strategic Deliverables</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {selectedService.benefits.map((benefit, index) => (
                        <li key={index} className="flex gap-2 items-start text-sm text-gray-700">
                          <CheckCircle2 className="w-4 h-4 text-brand-light shrink-0 mt-0.5" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal Actions */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
                  <p className="text-xs text-gray-400 text-center sm:text-left">
                    Questions? Reach out to our direct team for a bespoke brief.
                  </p>
                  <div className="flex gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => setSelectedService(null)}
                      className="flex-1 sm:flex-initial px-5 py-2.5 rounded-lg border border-gray-200 hover:bg-gray-50 text-gray-600 font-sans font-semibold text-xs uppercase tracking-wider transition-colors"
                    >
                      Close Details
                    </button>
                    <button
                      onClick={() => {
                        onOpenBookingWithService(selectedService.title);
                        setSelectedService(null);
                      }}
                      className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-brand-navy hover:bg-brand-deep text-white px-5 py-2.5 rounded-lg font-sans font-semibold text-xs tracking-wider uppercase transition-colors shadow-md"
                    >
                      <CalendarRange className="w-4 h-4" />
                      <span>Book Service Brief</span>
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
