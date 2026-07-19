import React, { useState } from "react";
import { Building2, Mail, Phone, MapPin, Send, CheckCircle2, Loader2, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    setNewsletterLoading(true);

    // Simulate Supabase/Email list insert
    console.log("Subscribing email to 'newsletter_subscribers' Supabase table:", newsletterEmail);

    await new Promise((resolve) => setTimeout(resolve, 800));

    setNewsletterLoading(false);
    setNewsletterSuccess(true);
    setNewsletterEmail("");
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-deep text-white border-t border-brand-navy/30 pt-16 pb-8 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-16">
          
          {/* Col 1: Branding & Narrative (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <a href="#hero" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-navy to-brand-light flex items-center justify-center text-white shadow-md">
                <Building2 className="w-4.5 h-4.5" />
              </div>
              <div>
                <span className="font-display font-bold text-lg tracking-wide text-white block leading-none">
                  FYONDER
                </span>
                <span className="text-[9px] font-sans font-medium tracking-widest text-brand-light uppercase block mt-0.5">
                  PROPERTIES
                </span>
              </div>
            </a>
            
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed max-w-sm">
              Fyonder Properties is an elite, licensed corporate real estate advisory agency providing strategic consultation, valuation modeling, buying representation, legal verification, and asset oversight.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              {[
                { icon: Linkedin, href: "https://linkedin.com", name: "LinkedIn" },
                { icon: Twitter, href: "https://twitter.com", name: "Twitter" },
                { icon: Facebook, href: "https://facebook.com", name: "Facebook" },
                { icon: Instagram, href: "https://instagram.com", name: "Instagram" }
              ].map((soc, i) => {
                const Icon = soc.icon;
                return (
                  <a
                    key={i}
                    href={soc.href}
                    target="_blank"
                    referrerPolicy="no-referrer"
                    className="p-2 rounded-lg bg-white/5 hover:bg-brand-light hover:text-brand-navy text-gray-300 transition-all duration-200"
                    aria-label={soc.name}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Col 2: Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-light">
              Corporate Desk
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
              <li><a href="#about" className="hover:text-white transition-colors">Our Story</a></li>
              <li><a href="#why" className="hover:text-white transition-colors">Why Fyonder</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Strategic Process</a></li>
              <li><a href="#team" className="hover:text-white transition-colors">Senior Advisors</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">Common FAQs</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Inquire Direct</a></li>
            </ul>
          </div>

          {/* Col 3: Key Services (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-light">
              Advisory Mandates
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-400">
              <li><a href="#services" className="hover:text-white transition-colors">Property Buying Assistance</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Property Selling Assistance</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Investment Consulting</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Property Valuation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Commercial Real Estate</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Legal & Documentation support</a></li>
            </ul>
          </div>

          {/* Col 4: Newsletter Brief (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-brand-light">
              Executive Newsletter
            </h4>
            <p className="text-gray-400 text-xs leading-relaxed">
              Subscribe to receive curated, bi-monthly market viability studies and local pricing trend models.
            </p>

            {newsletterSuccess ? (
              <div className="flex items-center gap-2 text-xs text-brand-light bg-brand-light/10 p-3 rounded-lg border border-brand-light/20">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscription recorded securely.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="e.g. e.vance@fyonder.com"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-brand-light"
                  />
                  <button
                    type="submit"
                    disabled={newsletterLoading}
                    className="absolute right-1.5 top-1.5 p-1.5 rounded-md bg-brand-navy hover:bg-brand-light text-white transition-colors"
                    aria-label="Subscribe"
                  >
                    {newsletterLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Send className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </form>
            )}

            <span className="text-[10px] text-gray-500 block">
              *We protect your address with industry-standard TLS encryption.
            </span>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[11px] text-gray-500">
          <div>
            <p>© {currentYear} Fyonder Properties LLC. All strategic rights reserved.</p>
            <p className="mt-1">Licensed Real Estate Advisory Chambers #4050-2016-NY.</p>
          </div>
          
          <div className="flex gap-4">
            <a href="#about" className="hover:text-gray-300 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#about" className="hover:text-gray-300 transition-colors">Terms & Conditions</a>
            <span>•</span>
            <a href="#contact" className="hover:text-gray-300 transition-colors">Confidentiality Covenant (NDA)</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
