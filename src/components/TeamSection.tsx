import React, { useState } from "react";
import { Mail, Phone, Linkedin, X, ShieldAlert, BadgeCheck } from "lucide-react";
import { TEAM_DATA } from "../data";
import { TeamMember } from "../types";
import { motion, AnimatePresence } from "motion/react";

export default function TeamSection() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  return (
    <section id="team" className="py-24 bg-gradient-to-b from-brand-soft to-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-light">
            OUR CORPORATE PARTNERS
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight leading-tight mt-2 mb-4">
            Meet Our Senior Advisory Committee
          </h2>
          <p className="text-gray-500 font-sans text-sm sm:text-base">
            At Fyonder, you work directly with senior partners who hold deep credentials in transactional law, financial analytics, and strategic land management.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_DATA.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col group"
            >
              {/* Photo Frame with zoom effect */}
              <div className="relative aspect-square overflow-hidden bg-gray-100">
                <img
                  src={member.photoUrl}
                  alt={member.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Visual Accent */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-brand-navy border border-white/20 uppercase tracking-wider flex items-center gap-1">
                  <BadgeCheck className="w-3.5 h-3.5 text-brand-light" />
                  <span>Verified</span>
                </div>
              </div>

              {/* Identity & Bio */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div>
                  <span className="text-xs font-bold text-brand-light uppercase tracking-wider block mb-1">
                    {member.position}
                  </span>
                  <h3 className="font-display font-bold text-base sm:text-lg text-brand-navy mb-2">
                    {member.name}
                  </h3>
                  <p className="text-gray-500 font-sans text-xs sm:text-sm leading-relaxed mb-6">
                    {member.bio}
                  </p>
                </div>

                {/* Contact Card Trigger */}
                <button
                  onClick={() => setSelectedMember(member)}
                  className="w-full py-2.5 rounded-lg border border-gray-200 hover:border-brand-navy hover:bg-brand-navy hover:text-white text-brand-navy font-sans font-semibold text-xs uppercase tracking-wider transition-all duration-300"
                >
                  Contact Advisor
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Direct Advisor Contact Modal */}
      <AnimatePresence>
        {selectedMember && (
          <>
            {/* Dark blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMember(null)}
              className="fixed inset-0 bg-brand-deep/80 z-50 backdrop-blur-sm"
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 15 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 15 }}
                className="bg-white rounded-2xl max-w-sm w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100"
              >
                {/* Close */}
                <button
                  onClick={() => setSelectedMember(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-brand-navy transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                  <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 border-2 border-brand-light shadow-md">
                    <img
                      src={selectedMember.photoUrl}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="text-[10px] font-bold text-brand-light uppercase tracking-widest block mb-1">
                    {selectedMember.position}
                  </span>
                  <h3 className="font-display font-bold text-lg text-brand-navy">
                    {selectedMember.name}
                  </h3>
                  <p className="text-xs text-gray-400 font-sans mt-1">
                    Fyonder General Advisory Chamber
                  </p>
                </div>

                {/* Direct Options */}
                <div className="space-y-3">
                  <a
                    href={`mailto:${selectedMember.email}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-brand-soft hover:bg-brand-light/10 text-brand-navy font-sans font-medium text-xs sm:text-sm transition-colors border border-brand-light/10"
                  >
                    <Mail className="w-4 h-4 text-brand-light shrink-0" />
                    <span className="truncate">{selectedMember.email}</span>
                  </a>

                  <a
                    href={`tel:${selectedMember.phone.replace(/\D/g, "")}`}
                    className="flex items-center gap-3 p-3 rounded-xl bg-brand-soft hover:bg-brand-light/10 text-brand-navy font-sans font-medium text-xs sm:text-sm transition-colors border border-brand-light/10"
                  >
                    <Phone className="w-4 h-4 text-brand-light shrink-0" />
                    <span>{selectedMember.phone}</span>
                  </a>

                  {selectedMember.linkedin && (
                    <a
                      href={selectedMember.linkedin}
                      target="_blank"
                      referrerPolicy="no-referrer"
                      className="flex items-center gap-3 p-3 rounded-xl bg-brand-soft hover:bg-brand-light/10 text-brand-navy font-sans font-medium text-xs sm:text-sm transition-colors border border-brand-light/10"
                    >
                      <Linkedin className="w-4 h-4 text-brand-light shrink-0" />
                      <span>LinkedIn Profile</span>
                    </a>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-gray-100 text-center">
                  <p className="text-[10px] text-gray-400 font-sans leading-relaxed">
                    *Our committee maintains absolute compliance with client NDA disclosures and transaction rules.
                  </p>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
