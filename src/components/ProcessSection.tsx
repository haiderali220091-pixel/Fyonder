import React, { useState } from "react";
import { MessagesSquare, Map, FileText, Sparkles, ChevronDown, ChevronUp } from "lucide-react";
import { PROCESS_STEPS_DATA } from "../data";
import { motion, AnimatePresence } from "motion/react";

const IconMap: Record<string, React.ComponentType<any>> = {
  MessagesSquare,
  Map,
  FileText,
  Sparkles
};

export default function ProcessSection() {
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  const toggleStep = (stepNumber: number) => {
    if (expandedStep === stepNumber) {
      setExpandedStep(null);
    } else {
      setExpandedStep(stepNumber);
    }
  };

  return (
    <section id="process" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-light">
            HOW WE PARTNER WITH YOU
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight leading-tight mt-2 mb-4">
            A Predictable, Thorough, and Secure Process
          </h2>
          <p className="text-gray-500 font-sans text-sm sm:text-base">
            From initial consultation through capital transfer and final handover, our operations are executed with strict legal safeguards and absolute transparency.
          </p>
        </div>

        {/* Process Timeline Card Flow */}
        <div className="relative">
          {/* Connector Line (Desktop) */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-100 -translate-y-1/2 hidden lg:block z-0" />

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
            {PROCESS_STEPS_DATA.map((step) => {
              const IconComponent = IconMap[step.icon] || MessagesSquare;
              const isExpanded = expandedStep === step.stepNumber;

              return (
                <div
                  key={step.stepNumber}
                  className={`bg-white rounded-2xl border transition-all duration-300 flex flex-col p-6 sm:p-8 cursor-pointer ${
                    isExpanded 
                      ? "border-brand-light shadow-md" 
                      : "border-gray-100 shadow-sm hover:border-gray-200"
                  }`}
                  onClick={() => toggleStep(step.stepNumber)}
                >
                  {/* Step Badge & Icon Header */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-4xl font-display font-extrabold text-brand-navy/10 leading-none">
                      0{step.stepNumber}
                    </span>
                    <div className={`p-3 rounded-xl transition-colors duration-300 ${
                      isExpanded ? "bg-brand-navy text-white" : "bg-brand-soft text-brand-navy"
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Text Description */}
                  <h3 className="font-display font-bold text-lg text-brand-navy mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Expand Toggle Trigger */}
                  <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-brand-navy group">
                    <span>{isExpanded ? "Hide Blueprint" : "Show Blueprint"}</span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-brand-light group-hover:translate-y-[-2px] transition-transform" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-brand-light group-hover:translate-y-[2px] transition-transform" />
                    )}
                  </div>

                  {/* Animated Blueprint Details */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs text-gray-600 font-sans leading-relaxed mt-4 pt-4 border-t border-dashed border-gray-100">
                          {step.details}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Informative Step Tag */}
        <div className="mt-12 text-center">
          <p className="text-xs text-gray-400 font-sans">
            *Note: Each step has explicit documentation benchmarks. Clients can review files in real-time. Click any step to read details.
          </p>
        </div>

      </div>
    </section>
  );
}
