import React, { useState } from "react";
import { FAQ_DATA } from "../data";
import { Plus, Minus, HelpCircle, MessagesSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function FAQSection() {
  const [openId, setOpenId] = useState<string | null>("faq1"); // open first by default

  const toggleFAQ = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-white to-brand-soft scroll-mt-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-light">
            FAQ / GENERAL INQUIRIES
          </span>
          <h2 className="font-display font-bold text-3xl text-brand-navy tracking-tight leading-tight mt-2 mb-4">
            Answers From Our Advisors
          </h2>
          <p className="text-gray-500 font-sans text-sm">
            Learn more about the corporate differences between Fyonder Properties, traditional transaction brokerages, and public listing platforms.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden transition-all duration-300"
              >
                {/* Header/Toggle Trigger */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-display font-semibold text-sm sm:text-base text-brand-navy hover:text-brand-light transition-colors"
                >
                  <div className="flex gap-3 items-center">
                    <HelpCircle className="w-5 h-5 text-brand-light shrink-0" />
                    <span>{faq.question}</span>
                  </div>
                  <div className={`p-1.5 rounded-lg shrink-0 transition-colors duration-200 ${isOpen ? "bg-brand-navy text-white" : "bg-gray-50 text-gray-400"}`}>
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </div>
                </button>

                {/* Animated Body */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 font-sans text-xs sm:text-sm text-gray-500 leading-relaxed border-t border-gray-50/50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Sub-Card: Unsolved Questions */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-brand-soft border border-brand-light/20 flex flex-col sm:flex-row gap-6 items-center justify-between shadow-sm">
          <div className="flex gap-4 items-center text-center sm:text-left">
            <div className="p-3 bg-white rounded-xl text-brand-navy shadow-sm shrink-0 hidden sm:block">
              <MessagesSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-display font-bold text-sm sm:text-base text-brand-navy">
                Have an asset-specific question?
              </h4>
              <p className="text-xs text-gray-500 mt-1 max-w-md">
                Our advisors provide private consultation calls under strict confidentiality covenants. Submit a booking for immediate assistance.
              </p>
            </div>
          </div>

          <a
            href="#booking-section"
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-brand-navy hover:bg-brand-deep text-white text-xs font-semibold uppercase tracking-wider transition-colors text-center shadow-md"
          >
            Ask An Advisor
          </a>
        </div>

      </div>
    </section>
  );
}
