import React, { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS_DATA } from "../data";
import { motion, AnimatePresence } from "motion/react";

export default function TestimonialSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const active = TESTIMONIALS_DATA[activeIndex];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background design grids */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-brand-light/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Quote Accent icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-full bg-brand-soft text-brand-light flex items-center justify-center shadow-sm">
            <Quote className="w-8 h-8 transform rotate-180" />
          </div>
        </div>

        {/* Dynamic Slideshow */}
        <div className="text-center relative min-h-[300px] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Star rating */}
              <div className="flex justify-center gap-1">
                {[...Array(active.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-brand-light text-brand-light" />
                ))}
              </div>

              {/* Feedback quote */}
              <p className="text-lg sm:text-2xl font-display font-medium text-brand-navy leading-relaxed max-w-3xl mx-auto italic">
                "{active.feedback}"
              </p>

              {/* Client Info */}
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                  <img
                    src={active.photoUrl}
                    alt={active.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm sm:text-base text-brand-navy">
                    {active.name}
                  </h4>
                  <p className="text-xs text-gray-400 font-sans mt-0.5">
                    {active.role} {active.company ? `at ${active.company}` : ""}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Buttons */}
        <div className="flex justify-center items-center gap-6 mt-12 relative z-10">
          <button
            onClick={prevTestimonial}
            className="p-2.5 rounded-full border border-gray-200 hover:bg-gray-50 text-brand-navy transition-all duration-200"
            aria-label="Previous review"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {TESTIMONIALS_DATA.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  activeIndex === idx ? "bg-brand-navy w-6" : "bg-gray-200"
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="p-2.5 rounded-full border border-gray-200 hover:bg-gray-50 text-brand-navy transition-all duration-200"
            aria-label="Next review"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </section>
  );
}
