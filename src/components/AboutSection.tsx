import React, { useState } from "react";
import { ShieldCheck, Target, Compass, Award, Users, FileLock2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState<"story" | "mission" | "vision">("story");

  const coreValues = [
    {
      icon: ShieldCheck,
      title: "Uncompromising Integrity",
      desc: "Absolute honesty and transparency underpins every strategic blueprint, transaction sheet, and client advisory session."
    },
    {
      icon: Award,
      title: "Analytical Excellence",
      desc: "We substitute intuition with data-driven modeling, leveraging historic pricing trend indexes and micro-market analysis."
    },
    {
      icon: FileLock2,
      title: "Absolute Discretion",
      desc: "We handle corporate footprints and high-net-worth individual transactions with the highest standard of security and privacy."
    },
    {
      icon: Users,
      title: "Client-Centric Mandate",
      desc: "Our representation is strictly single-mandate: we advocate exclusively for your financial, lifestyle, or portfolio interests."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-brand-soft to-white relative overflow-hidden scroll-mt-20">
      {/* Background Graphic Accents */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-brand-light/10 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-80 h-80 bg-brand-navy/5 rounded-full blur-2xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Photo Showcase & Trust Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/5] max-w-md mx-auto">
              <img
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80"
                alt="Fyonder corporate consulting office"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-deep/80 via-transparent to-transparent" />
              
              {/* Bottom tag inside photo */}
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-light">Est. 2016</span>
                <h4 className="font-display font-semibold text-lg mt-1">Fyonder Corporate Chambers</h4>
                <p className="text-xs text-gray-200 mt-1">Where discrete transactions and portfolio masterplans are structured daily.</p>
              </div>
            </div>

            {/* Overlapping Glass Card */}
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-8 -right-4 md:right-4 bg-white/95 backdrop-blur-md p-6 rounded-xl shadow-xl border border-gray-100 max-w-xs hidden sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-brand-light/20 flex items-center justify-center text-brand-navy">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-display font-bold text-sm text-brand-navy">Regulated Advisors</h5>
                  <p className="text-xs text-gray-500 mt-0.5">Compliant with absolute national standards.</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Tabbed Copy & Narrative */}
          <div className="lg:col-span-7">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-light block mb-2">
              ABOUT FYONDER
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight leading-tight mb-6">
              A Bespoke Advisory Built On Absolute Trust and Intelligence
            </h2>

            {/* Navigation Tabs */}
            <div className="flex border-b border-gray-100 mb-6 gap-2 sm:gap-6">
              {(["story", "mission", "vision"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-3 px-1 font-sans font-semibold text-sm uppercase tracking-wider relative transition-colors ${
                    activeTab === tab ? "text-brand-navy" : "text-gray-400 hover:text-brand-navy"
                  }`}
                >
                  {tab === "story" ? "Our Story" : tab === "mission" ? "Our Mission" : "Our Vision"}
                  {activeTab === tab && (
                    <motion.div
                      layoutId="aboutActiveTabLine"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-navy"
                    />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[160px] mb-8">
              <AnimatePresence mode="wait">
                {activeTab === "story" && (
                  <motion.div
                    key="story"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed space-y-4"
                  >
                    <p>
                      Fyonder Properties was established with a singular objective: to dismantle the chaotic, transaction-first environment of typical real estate brokerages and replace it with a calm, analytical, highly strategic advisory experience.
                    </p>
                    <p>
                      Our founders observed that high-net-worth buyers, multi-generational families, and expanding corporations were underserved by mass-market portals. They required deep advisory depth—allies who evaluate zoning codes, capital growth yields, and regulatory disclosures with absolute surgical rigor before any paperwork is signed.
                    </p>
                  </motion.div>
                )}

                {activeTab === "mission" && (
                  <motion.div
                    key="mission"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed space-y-4"
                  >
                    <div className="flex gap-4 items-start bg-brand-soft p-4 rounded-xl border-l-4 border-brand-navy">
                      <Target className="w-6 h-6 text-brand-navy shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-display font-bold text-brand-navy text-sm sm:text-base">Guarding Client Capital & Standardizing Excellence</h4>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                          Our mission is to stand as an impenetrable shield for our clients' capital. We provide unbiased, rigorously audited real estate insights and negotiate single-mindedly to maximize values, secure yields, and provide flawless regulatory transitions.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === "vision" && (
                  <motion.div
                    key="vision"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="text-gray-600 font-sans text-sm sm:text-base leading-relaxed space-y-4"
                  >
                    <div className="flex gap-4 items-start bg-brand-soft p-4 rounded-xl border-l-4 border-brand-light">
                      <Compass className="w-6 h-6 text-brand-light shrink-0 mt-0.5" />
                      <div>
                        <h4 className="font-display font-bold text-brand-navy text-sm sm:text-base">Setting the Benchmark for Corporate and Family Representation</h4>
                        <p className="text-xs sm:text-sm text-gray-600 mt-1">
                          Our vision is to expand our advisory network globally as the premier, trusted custodian for personal estates and commercial holdings. We strive to set an industry benchmark where luxury service meets flawless scientific and legal analysis.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Core Values Sub-grid */}
            <div>
              <h3 className="font-display font-bold text-lg text-brand-navy mb-4">
                Why Clients Trust Fyonder Properties
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {coreValues.map((val, idx) => {
                  const Icon = val.icon;
                  return (
                    <motion.div
                      key={idx}
                      whileHover={{ y: -2 }}
                      className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm flex gap-3"
                    >
                      <div className="p-2 rounded-lg bg-brand-soft text-brand-navy h-fit">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h5 className="font-display font-bold text-xs sm:text-sm text-brand-navy">
                          {val.title}
                        </h5>
                        <p className="text-xs text-gray-500 mt-1 leading-normal">
                          {val.desc}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
