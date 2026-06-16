import React from "react";
import { Briefcase, Heart, Layers, Sparkles, Cpu, CheckCircle2, ArrowRight } from "lucide-react";
import { Service, AdminSettings } from "../types";
import { motion } from "motion/react";

interface ServicesProps {
  setRoute: (route: string) => void;
  services: Service[];
  settings: AdminSettings;
}

// Map icon string to component
const IconMap: { [key: string]: any } = {
  Briefcase: Briefcase,
  Heart: Heart,
  Layers: Layers,
  Sparkles: Sparkles,
  Cpu: Cpu
};

export default function Services({ setRoute, services, settings }: ServicesProps) {
  const handleContact = (serviceName: string) => {
    // Send to contact and maybe set query parameters or focus
    setRoute("#/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-32 pb-20 space-y-24" id="services-page-container">
      
      {/* 1. Header Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <h2 className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
          Our Specialities
        </h2>
        <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          Web Engineering Engineered to Build Direct Business Value
        </h1>
        <p className="font-sans text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          We do not build generic page structures. We design secure, lightweight, premium digital websites configured to make your leads convert and build lifetime trust.
        </p>
      </section>

      {/* 2. Services Detailed Presentation */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 gap-12">
          {services.map((serv, index) => {
            const IconComponent = IconMap[serv.icon] || Briefcase;
            const isEven = index % 2 === 0;

            return (
              <motion.div
                key={serv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-center p-8 sm:p-12 rounded-3xl bg-slate-50 border border-slate-100 ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
                id={`service-detail-${serv.id}`}
              >
                {/* Visual Icon and background circle mockup */}
                <div className="w-full lg:w-2/5 flex flex-col justify-center items-center p-6 bg-white border border-slate-100 rounded-2xl aspect-square relative overflow-hidden group">
                  <div className="absolute inset-0 bg-radial from-blue-50/40 via-transparent to-transparent opacity-60"></div>
                  <div className="h-16 w-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <IconComponent className="h-8 w-8" />
                  </div>
                  <h3 className="font-sans text-2xl font-extrabold text-slate-950 text-center tracking-tight">
                    {serv.title}
                  </h3>
                  <div className="font-mono text-[10px] font-bold text-blue-500 tracking-wider uppercase mt-2 bg-blue-50 px-3 py-1 rounded-full">
                    SLA Checked
                  </div>
                </div>

                {/* Service description details */}
                <div className="w-full lg:w-3/5 space-y-6">
                  <p className="font-sans text-lg font-bold text-slate-900 leading-normal">
                    {serv.description}
                  </p>
                  <p className="font-sans text-sm text-slate-500 leading-relaxed">
                    {serv.fullDetails}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4.5 pt-4 border-t border-slate-100">
                    {serv.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                        <span className="font-sans text-xs text-slate-700 font-medium leading-relaxed">
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-6">
                    <button
                      onClick={() => handleContact(serv.title)}
                      className="inline-flex items-center gap-2 rounded-xl bg-slate-900 text-white font-semibold text-xs py-3 px-5 hover:bg-blue-600 cursor-pointer transition-all"
                    >
                      <span>Inquire about {serv.title}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. Industry focus bento grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-blue-600">
            Sector-Focused Optimization
          </h2>
          <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            How we tailor web blueprints for your industry
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              sector: "Clinics & Doctors",
              factor: "Reassurance & Scheduling",
              details: "We utilize soft palettes, detailed specialist backgrounds, and a frictionless appointment booking engine to double client intake trust rates."
            },
            {
              sector: "Law Firms",
              factor: "Prestige & Advisory Briefs",
              details: "Editorial custom typography, structural outcomes reporting tabs, and bulletproof intake sheets geared for high-stakes dispute resolution."
            },
            {
              sector: "Construction & Build",
              factor: "Portfolio Scale & Load Speed",
              details: "Rigorous lazy-loading and geometric grid displays showcase million-dollar projects instantly without mobile rendering delays."
            },
            {
              sector: "Real Estate Brokers",
              factor: "Filtered Inquiries",
              details: "Custom real-time filtration, immersive modernist lightboxes and integrated WhatsApp communication modules for local market authority."
            }
          ].map((scope, idx) => (
            <div key={idx} className="p-6 bg-slate-50 rounded-2xl border border-slate-100/60 flex flex-col gap-3">
              <span className="font-mono text-[10px] font-bold text-blue-600 uppercase tracking-widest">
                {scope.sector}
              </span>
              <h4 className="font-sans text-base font-bold text-slate-900">
                {scope.factor}
              </h4>
              <p className="font-sans text-xs text-slate-500 leading-relaxed flex-1">
                {scope.details}
              </p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
