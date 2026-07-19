import React from "react";
import { 
  Award, 
  Eye, 
  BarChart3, 
  UserCheck, 
  MessageSquareText, 
  ShieldCheck 
} from "lucide-react";
import { WHY_CHOOSE_DATA } from "../data";
import { WhyValue } from "../types";

const IconMap: Record<string, React.ComponentType<any>> = {
  Award,
  Eye,
  BarChart3,
  UserCheck,
  MessageSquareText,
  ShieldCheck
};

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-gradient-to-b from-white to-brand-soft scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-light">
            THE FYONDER ADVANTAGE
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight leading-tight mt-2 mb-4">
            Unwavering Professionalism At Every Interface
          </h2>
          <p className="text-gray-500 font-sans text-sm sm:text-base">
            We are not merely realtors; we are your dedicated financial and structural counselors. Here is how we ensure your objectives are reached with absolute security and efficiency.
          </p>
        </div>

        {/* 6 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {WHY_CHOOSE_DATA.map((item) => {
            const IconComponent = IconMap[item.icon] || Award;
            return (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md border border-gray-100 transition-all duration-300 flex flex-col items-start gap-5 hover:-translate-y-1"
              >
                {/* Icon Container */}
                <div className="p-3.5 rounded-xl bg-brand-soft text-brand-navy">
                  <IconComponent className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="font-display font-bold text-lg text-brand-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 font-sans text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dynamic Highlight Card */}
        <div className="mt-16 bg-gradient-to-r from-brand-navy to-brand-deep rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl">
          {/* Subtle design circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-x-20 -translate-y-20 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand-light/10 rounded-full -translate-x-20 translate-y-20 pointer-events-none" />

          <div className="relative z-10 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-light">THE ADVISORY MANDATE</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl mt-2 mb-4 leading-tight">
              Single-Broker Legal Exclusivity
            </h3>
            <p className="text-gray-300 font-sans text-sm sm:text-base leading-relaxed">
              When you contract with Fyonder Properties, you receive absolute loyalty. We work as single-party exclusive mandated representatives, eliminating double-broker commissions, hidden markups, and structural conflicts of interest completely.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
