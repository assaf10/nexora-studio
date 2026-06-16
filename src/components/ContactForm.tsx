import React, { useState } from "react";
import { Mail, MessageSquare, Send, CheckCircle2, User, Building, Landmark, ChevronRight } from "lucide-react";
import { AdminSettings } from "../types";
import { motion } from "motion/react";

interface ContactFormProps {
  settings: AdminSettings;
}

export default function ContactForm({ settings }: ContactFormProps) {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    company: "",
    website: "",
    service: "business-websites",
    budget: "$2,000 - $5,050",
    message: "",
    acceptTerms: true
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const budgetOptions = [
    "Under $2,000",
    "$2,000 - $5,000",
    "$5,000 - $10,000",
    "$10,000+"
  ];

  const serviceOptions = [
    { value: "business-websites", label: "Business Website" },
    { value: "medical-websites", label: "Clinic / Medical Site" },
    { value: "landing-pages", label: "Conversion Landing Page" },
    { value: "website-redesign", label: "Outdated Site Redesign" },
    { value: "custom-web-solutions", label: "Custom Solution" }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      alert("Please fill out all required fields.");
      return;
    }

    setIsSubmitting(true);

    // Simulate reliable API response
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      // Reset form save for terms
      setFormState({
        name: "",
        email: "",
        company: "",
        website: "",
        service: "business-websites",
        budget: "$2,000 - $5,050",
        message: "",
        acceptTerms: true
      });
    }, 1500);
  };

  const formattedWhatsApp = settings.whatsappNumber.replace(/[^0-9+]/g, "");

  return (
    <div className="bg-white border border-slate-100 rounded-3xl shadow-xl p-6 sm:p-9" id="interactive-contact-card">
      {isSubmitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-12 space-y-5"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600 border border-emerald-100">
            <CheckCircle2 className="h-8 w-8 animate-bounce-once" />
          </div>
          <div className="space-y-2">
            <h3 className="font-sans text-2xl font-bold text-slate-900">
              Inquiry Received Successfully!
            </h3>
            <p className="font-sans text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
              Thank you for choosing Nexora Studio. Our lead strategy specialist will review your project parameters and reach out via email within 4 business hours with a formal strategy brief.
            </p>
          </div>
          <div className="pt-4 flex flex-col sm:flex-row gap-2.5 justify-center">
            <button
              onClick={() => setIsSubmitted(false)}
              className="px-5 py-2.5 text-xs font-bold bg-slate-50 border border-slate-100 rounded-xl text-slate-700 hover:bg-slate-100 transition cursor-pointer"
            >
              Submit Another Inquiry
            </button>
            <a
              href={`https://wa.me/${formattedWhatsApp}?text=Hi%20Nexora%20Studio,%20I%20just%20submitted%20a%20strategy%20brief%20and%20wanted%20to%20connect%20details!`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-emerald-600 rounded-xl hover:bg-emerald-700 transition"
            >
              <span>Instant WhatsApp Chat</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-1">
            <h3 className="font-sans text-xl font-bold text-slate-900">
              Launch Your Web Strategy
            </h3>
            <p className="font-sans text-xs text-slate-500">
              Submit your project goals and receive a free custom design consultation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Name Input */}
            <div className="space-y-1.5">
              <label htmlFor="user-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Full Name <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <User className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  id="user-name"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  required
                  className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-950 focus:outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="space-y-1.5">
              <label htmlFor="user-email" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Email Address <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Mail className="h-4 w-4" />
                </span>
                <input
                  type="email"
                  id="user-email"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="john@company.com"
                  required
                  className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-950 focus:outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Company Name */}
            <div className="space-y-1.5">
              <label htmlFor="company-name" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Company / Practice Name
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Building className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  id="company-name"
                  value={formState.company}
                  onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                  placeholder="e.g. Atlas Group"
                  className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-950 focus:outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>

            {/* Current Website URL */}
            <div className="space-y-1.5">
              <label htmlFor="current-site" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Current Website URL
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                  <Landmark className="h-4 w-4" />
                </span>
                <input
                  type="text"
                  id="current-site"
                  value={formState.website}
                  onChange={(e) => setFormState({ ...formState, website: e.target.value })}
                  placeholder="e.g. www.mycompany.com"
                  className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-950 focus:outline-none transition-all placeholder:text-slate-400"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Preferred Service Type */}
            <div className="space-y-1.5">
              <label htmlFor="target-service" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Project Goal Type
              </label>
              <select
                id="target-service"
                value={formState.service}
                onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 px-3.5 text-sm text-slate-950 focus:outline-none transition-all"
              >
                {serviceOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Estimated Budget */}
            <div className="space-y-1.5">
              <label htmlFor="estimated-budget" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
                Project Budget Range
              </label>
              <select
                id="estimated-budget"
                value={formState.budget}
                onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 px-3.5 text-sm text-slate-950 focus:outline-none transition-all"
              >
                {budgetOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Project Details textarea */}
          <div className="space-y-1.5">
            <label htmlFor="project-message" className="block text-xs font-bold uppercase tracking-wider text-slate-700">
              Briefly describe your objectives <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute top-3.5 left-3.5 text-slate-400">
                <MessageSquare className="h-4 w-4" />
              </span>
              <textarea
                id="project-message"
                value={formState.message}
                onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                rows={4}
                required
                placeholder="What challenges are you aiming to solve? E.g., our current layout converts poorly; we need patient forms directly, etc."
                className="w-full bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-950 focus:outline-none transition-all placeholder:text-slate-400"
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 pt-1.5">
            <input
              type="checkbox"
              id="privacy-terms"
              checked={formState.acceptTerms}
              onChange={(e) => setFormState({ ...formState, acceptTerms: e.target.checked })}
              className="h-4.5 w-4.5 rounded-sm border-slate-200 text-blue-600 focus:ring-blue-500 mt-0.5 cursor-pointer"
            />
            <label htmlFor="privacy-terms" className="text-xs text-slate-500 leading-relaxed max-w-md select-none">
              I agree to confidential advisory processing. Nexora Studio protects secure project descriptions and business statistics.
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-900 py-4.5 px-4 text-center text-sm font-semibold text-white shadow-xs hover:bg-blue-600 active:scale-98 transition disabled:bg-slate-300 disabled:cursor-not-allowed cursor-pointer"
            id="contact-form-submit-btn"
          >
            {isSubmitting ? (
              <div className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
            ) : (
              <>
                <span>Submit Strategy Brief</span>
                <Send className="h-4 w-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}
