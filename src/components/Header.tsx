import React, { useState, useEffect } from "react";
import { Menu, X, Phone, CalendarRange, Building2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onOpenBooking: () => void;
}

export default function Header({ onOpenBooking }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      // Background styling toggle
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Track active section
      const sections = ["hero", "about", "services", "why", "process", "team", "faq", "contact"];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetHeight = element.offsetHeight;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about", key: "about" },
    { name: "Services", href: "#services", key: "services" },
    { name: "Why Us", href: "#why", key: "why" },
    { name: "Process", href: "#process", key: "process" },
    { name: "Team", href: "#team", key: "team" },
    { name: "FAQ", href: "#faq", key: "faq" },
    { name: "Contact", href: "#contact", key: "contact" },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-gray-100 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("#hero");
            }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-brand-navy to-brand-light flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-105">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-wide text-brand-navy block leading-none">
                FYONDER
              </span>
              <span className="text-[10px] font-sans font-medium tracking-widest text-brand-light uppercase block mt-1">
                PROPERTIES
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.key}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.href);
                }}
                className={`font-sans font-medium text-sm tracking-wide transition-colors duration-200 relative py-1 ${
                  activeSection === link.key
                    ? "text-brand-navy"
                    : "text-gray-500 hover:text-brand-navy"
                }`}
              >
                {link.name}
                {activeSection === link.key && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand-light rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:+15551204000"
              className="flex items-center gap-2 font-sans font-medium text-sm text-brand-navy hover:text-brand-light transition-colors"
            >
              <Phone className="w-4 h-4 text-brand-light" />
              <span>+1 (555) 120-4000</span>
            </a>
            <button
              onClick={onOpenBooking}
              className="flex items-center gap-2 bg-gradient-to-r from-brand-navy to-brand-light hover:from-brand-deep hover:to-brand-navy text-white px-5 py-2.5 rounded-lg font-sans font-semibold text-xs tracking-wider uppercase shadow-md transition-all duration-300 transform hover:-translate-y-0.5"
            >
              <CalendarRange className="w-4 h-4" />
              <span>Free Consultation</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex items-center lg:hidden gap-3">
            <button
              onClick={onOpenBooking}
              className="bg-brand-navy text-white p-2.5 rounded-lg shadow-sm"
              aria-label="Quick consultation"
            >
              <CalendarRange className="w-4 h-4" />
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-lg border border-gray-200 text-brand-navy hover:bg-gray-50 transition-colors"
              aria-label="Toggle navigation"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-40 lg:hidden"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              className="fixed right-0 top-0 bottom-0 w-80 max-w-full bg-white z-50 p-6 flex flex-col justify-between shadow-2xl lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-brand-navy flex items-center justify-center text-white font-bold">
                      <Building2 className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-display font-bold text-lg text-brand-navy block leading-none">
                        FYONDER
                      </span>
                      <span className="text-[9px] font-sans font-medium tracking-widest text-brand-light block uppercase mt-0.5">
                        PROPERTIES
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col gap-5 pt-8">
                  {navLinks.map((link) => (
                    <a
                      key={link.key}
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.href);
                      }}
                      className={`font-sans font-semibold text-base py-1 transition-colors ${
                        activeSection === link.key
                          ? "text-brand-light pl-2 border-l-2 border-brand-light"
                          : "text-gray-600 hover:text-brand-navy"
                      }`}
                    >
                      {link.name}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-gray-100 flex flex-col gap-4">
                <a
                  href="tel:+15551204000"
                  className="flex items-center gap-3 text-brand-navy font-semibold text-sm py-2"
                >
                  <Phone className="w-4 h-4 text-brand-light" strokeWidth={2} />
                  <span>+1 (555) 120-4000</span>
                </a>
                <button
                  onClick={() => {
                    setIsOpen(false);
                    onOpenBooking();
                  }}
                  className="w-full flex items-center justify-center gap-2 bg-brand-navy text-white py-3 rounded-lg font-sans font-semibold text-xs tracking-wider uppercase shadow-md"
                >
                  <CalendarRange className="w-4 h-4" />
                  <span>Free Consultation</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
