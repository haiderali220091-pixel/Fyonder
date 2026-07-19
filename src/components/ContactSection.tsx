import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, AlertCircle, CheckCircle2, Loader2, Compass } from "lucide-react";
import { ContactMessage } from "../types";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !subject || !message) {
      setError("Please fill out all contact fields.");
      return;
    }

    setLoading(true);

    // Prepare message payload for potential Supabase integration
    const contactPayload = {
      sender_name: name,
      sender_email: email,
      message_subject: subject,
      message_body: message,
      submitted_at: new Date().toISOString()
    };

    try {
      console.log("Submitting contact message to Supabase table 'contact_inquiries':", contactPayload);

      // Save locally to simulate persistence
      const history: ContactMessage[] = JSON.parse(localStorage.getItem("fyonder_messages") || "[]");
      const newMsg: ContactMessage = {
        id: crypto.randomUUID(),
        name,
        email,
        subject,
        message,
        submittedAt: new Date().toISOString()
      };
      history.push(newMsg);
      localStorage.setItem("fyonder_messages", JSON.stringify(history));

      // Realistic 1s delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSuccess(true);
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

    } catch (err) {
      setError("Failed to transmit message. Please verify network connections.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-white scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-light">
            CONNECT WITH US
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-brand-navy tracking-tight leading-tight mt-2 mb-4">
            Begin the Conversation
          </h2>
          <p className="text-gray-500 font-sans text-sm sm:text-base">
            Reach out to our partners for immediate assistance, media inquiries, general agency partnerships, or corporate presentations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Left Column: Coordinates & Blueprint Map */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              
              {/* Address */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-brand-soft border border-gray-100 shadow-sm">
                <div className="p-3 bg-white text-brand-navy rounded-xl shadow-sm h-fit">
                  <MapPin className="w-5 h-5 text-brand-light" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-brand-navy">Corporate Chambers</h4>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                    Suite 800, Elite Horizon Towers, <br />
                    742 Primrose Lane, New York, NY 10019
                  </p>
                </div>
              </div>

              {/* Direct Telephone */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-brand-soft border border-gray-100 shadow-sm">
                <div className="p-3 bg-white text-brand-navy rounded-xl shadow-sm h-fit">
                  <Phone className="w-5 h-5 text-brand-light" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-brand-navy">Direct Voice Lines</h4>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                    General: +1 (555) 120-4000 <br />
                    Facsimile: +1 (555) 120-4009
                  </p>
                </div>
              </div>

              {/* Email Addresses */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-brand-soft border border-gray-100 shadow-sm">
                <div className="p-3 bg-white text-brand-navy rounded-xl shadow-sm h-fit">
                  <Mail className="w-5 h-5 text-brand-light" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-brand-navy">Digital Registry</h4>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                    advisory@fyonder.com <br />
                    corporate@fyonder.com
                  </p>
                </div>
              </div>

              {/* Business Hours */}
              <div className="flex gap-4 items-start p-5 rounded-2xl bg-brand-soft border border-gray-100 shadow-sm">
                <div className="p-3 bg-white text-brand-navy rounded-xl shadow-sm h-fit">
                  <Clock className="w-5 h-5 text-brand-light" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-brand-navy">Advisory Hours</h4>
                  <p className="text-xs sm:text-sm text-gray-500 mt-1 leading-relaxed">
                    Monday – Friday: 08:30 AM – 06:00 PM EST <br />
                    Saturday: By Prior Committee Appointment Only
                  </p>
                </div>
              </div>

            </div>

            {/* Architectural Blueprint Google Maps Placeholder */}
            <div className="relative rounded-2xl overflow-hidden h-64 border border-brand-light/30 shadow-inner flex flex-col justify-center items-center text-center p-6 bg-brand-deep map-grid-bg">
              {/* Outer boundary circles */}
              <div className="absolute inset-0 bg-brand-navy/85 backdrop-blur-[2px] z-0" />
              
              <div className="relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-full bg-brand-light/20 flex items-center justify-center mx-auto text-brand-light border border-brand-light/30 animate-float">
                  <Compass className="w-6 h-6" />
                </div>
                <div>
                  <h5 className="font-display font-bold text-sm text-white tracking-wide">
                    Interactive Map Chamber
                  </h5>
                  <p className="text-[11px] text-gray-300 font-sans max-w-xs mx-auto mt-1 leading-relaxed">
                    742 Primrose Lane, Midtown District, NY <br />
                    <span className="text-brand-light font-medium">GPS: 40.7128° N, 74.0060° W</span>
                  </p>
                </div>
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-block px-4 py-2 rounded-lg bg-brand-light hover:bg-white hover:text-brand-navy text-white text-[10px] font-bold uppercase tracking-wider transition-colors shadow-md"
                >
                  Retrieve Live Coordinates
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: General Message Form */}
          <div className="lg:col-span-7">
            <div className="bg-brand-soft rounded-2xl p-8 border border-gray-100 shadow-sm h-full flex flex-col justify-between">
              <div>
                <h3 className="font-display font-bold text-lg text-brand-navy mb-2">
                  Direct Messaging Desk
                </h3>
                <p className="text-xs text-gray-500 mb-6">
                  Complete this form for general inquiries, press kits, or executive hiring questions.
                </p>

                {success ? (
                  <div className="text-center py-12 px-4 space-y-6 bg-white rounded-2xl border border-gray-100 shadow-inner my-auto">
                    <div className="w-14 h-14 rounded-full bg-brand-light/20 text-brand-navy flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-base text-brand-navy">Message Securely Received</h4>
                      <p className="text-xs text-gray-500 font-sans mt-2 max-w-xs mx-auto">
                        Thank you for reaching out. A corporate representative has queued your inquiry for review.
                      </p>
                    </div>
                    <button
                      onClick={() => setSuccess(false)}
                      className="px-4 py-2 rounded-lg bg-brand-navy hover:bg-brand-deep text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-md"
                    >
                      Transmit Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4 font-sans">
                    {error && (
                      <div className="p-4 rounded-xl bg-red-50 text-red-700 text-xs sm:text-sm flex gap-2 items-center">
                        <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                        <span>{error}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Eleanor Vance"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                          Your Email
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. e.vance@fyonder.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white transition-colors"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                        Subject
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Corporate Asset Sourcing"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                        Message Content
                      </label>
                      <textarea
                        rows={5}
                        required
                        placeholder="Write your brief message here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full sm:w-auto px-6 py-3.5 rounded-lg bg-brand-navy hover:bg-brand-deep text-white font-sans font-bold text-xs tracking-wider uppercase transition-colors flex items-center justify-center gap-2 shadow-md disabled:opacity-80"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Transmitting...</span>
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
