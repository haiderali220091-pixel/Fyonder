import React, { useState, useEffect } from "react";
import { SERVICES_DATA } from "../data";
import { ConsultationSubmission } from "../types";
import { CalendarRange, Sparkles, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface BookingFormProps {
  preselectedService?: string;
  onSuccessClose?: () => void;
  isEmbed?: boolean;
}

export default function BookingForm({ preselectedService = "", onSuccessClose, isEmbed = false }: BookingFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [serviceRequired, setServiceRequired] = useState(preselectedService || "");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Sync preselected service from modal triggers
  useEffect(() => {
    if (preselectedService) {
      setServiceRequired(preselectedService);
    }
  }, [preselectedService]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Form validation
    if (!fullName || !email || !phone || !serviceRequired || !preferredDate || !preferredTime) {
      setError("Please fill out all mandatory fields.");
      return;
    }

    setLoading(true);

    // Structure data exactly as it would insert into a Supabase table
    const supabasePayload = {
      full_name: fullName,       // text
      email: email,               // text
      phone_number: phone,        // text
      service_required: serviceRequired, // text
      preferred_date: preferredDate,     // date
      preferred_time: preferredTime,     // time
      client_message: message,           // text
      created_at: new Date().toISOString() // timestamp
    };

    try {
      // Simulate API call to Supabase
      console.log("Submitting payload to Supabase table: 'consultation_bookings'", supabasePayload);
      
      // Save locally in localStorage to preserve history across reloads (Premium local resilience)
      const localHistory: ConsultationSubmission[] = JSON.parse(localStorage.getItem("fyonder_bookings") || "[]");
      const newSubmission: ConsultationSubmission = {
        id: crypto.randomUUID(),
        fullName,
        email,
        phone,
        serviceRequired,
        preferredDate,
        preferredTime,
        message,
        submittedAt: new Date().toISOString()
      };
      
      localHistory.push(newSubmission);
      localStorage.setItem("fyonder_bookings", JSON.stringify(localHistory));

      // 1.2s realistic network duration
      await new Promise((resolve) => setTimeout(resolve, 1200));
      
      setSuccess(true);
      
      // Clear inputs
      setFullName("");
      setEmail("");
      setPhone("");
      setServiceRequired("");
      setPreferredDate("");
      setPreferredTime("");
      setMessage("");

    } catch (err) {
      setError("An unexpected network error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`w-full ${isEmbed ? "" : "max-w-xl mx-auto"} bg-white rounded-2xl border border-gray-100 ${isEmbed ? "p-4 sm:p-6" : "p-8 shadow-xl"}`}>
      
      {/* Title block */}
      {!isEmbed && (
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-full bg-brand-soft text-brand-navy flex items-center justify-center mx-auto mb-4">
            <CalendarRange className="w-6 h-6" />
          </div>
          <h3 className="font-display font-bold text-xl sm:text-2xl text-brand-navy">
            Reserve Your Strategic Consultation
          </h3>
          <p className="text-gray-500 text-xs sm:text-sm font-sans mt-2">
            Speak directly with our senior counsel. Complete our secure registry.
          </p>
        </div>
      )}

      {success ? (
        <div className="text-center py-12 px-4 space-y-6">
          <div className="w-16 h-16 rounded-full bg-brand-light/20 text-brand-navy flex items-center justify-center mx-auto animate-pulse">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <div className="space-y-2">
            <h4 className="font-display font-bold text-lg text-brand-navy">
              Registry Booking Submitted
            </h4>
            <p className="text-gray-600 font-sans text-sm leading-relaxed max-w-sm mx-auto">
              Thank you for contacting Fyonder Properties. Our team will get back to you shortly.
            </p>
          </div>
          
          <div className="pt-4 flex gap-3 justify-center">
            {onSuccessClose ? (
              <button
                onClick={onSuccessClose}
                className="px-5 py-2.5 rounded-lg bg-brand-navy text-white text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-deep shadow-md"
              >
                Close Window
              </button>
            ) : (
              <button
                onClick={() => setSuccess(false)}
                className="px-5 py-2.5 rounded-lg bg-brand-soft text-brand-navy text-xs font-semibold uppercase tracking-wider transition-colors hover:bg-brand-light/10"
              >
                Book Another Brief
              </button>
            )}
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4 font-sans">
          
          {/* Error Banner */}
          {error && (
            <div className="p-4 rounded-xl bg-red-50 text-red-700 text-xs sm:text-sm flex gap-2 items-center">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Eleanor Vance"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white placeholder-gray-400 transition-colors"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                Email Address <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                required
                placeholder="e.g. e.vance@fyonder.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white placeholder-gray-400 transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +1 (555) 120-4050"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white placeholder-gray-400 transition-colors"
              />
            </div>
          </div>

          {/* Service Required Select */}
          <div>
            <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
              Service Required <span className="text-red-500">*</span>
            </label>
            <select
              required
              value={serviceRequired}
              onChange={(e) => setServiceRequired(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white transition-colors"
            >
              <option value="" disabled>Select a professional service...</option>
              {SERVICES_DATA.map((srv) => (
                <option key={srv.id} value={srv.title}>
                  {srv.title}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                Preferred Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                required
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white transition-colors"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
                Preferred Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                required
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white transition-colors"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label className="block text-xs font-semibold text-brand-navy uppercase tracking-wider mb-1.5">
              Message / Consultation Criteria
            </label>
            <textarea
              rows={3}
              placeholder="Provide a brief context of your assets, targets, or timelines..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-brand-light focus:outline-none focus:ring-1 focus:ring-brand-light text-sm text-gray-800 bg-white placeholder-gray-400 transition-colors"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-lg bg-gradient-to-r from-brand-navy to-brand-light hover:from-brand-deep hover:to-brand-navy text-white font-sans font-bold text-xs tracking-wider uppercase shadow-md transition-all duration-300 flex items-center justify-center gap-2 mt-2 disabled:opacity-80 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Simulating Supabase Entry...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Register Consultation</span>
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
