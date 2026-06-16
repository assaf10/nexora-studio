import React from "react";
import ContactForm from "../components/ContactForm";
import { Mail, Phone, Clock, MessageSquare, ShieldCheck, CornerDownRight } from "lucide-react";
import { AdminSettings } from "../types";

interface ContactProps {
  settings: AdminSettings;
}

export default function Contact({ settings }: ContactProps) {
  const formattedWhatsApp = settings.whatsappNumber.replace(/[^0-9+]/g, "");

  return (
    <div className="pt-32 pb-20 space-y-24" id="contact-page-container">
      
      {/* 1. Introductory header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4 text-center">
        <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
          Connect With Us
        </h2>
        <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          Let&apos;s Build Something Unfathomably Fast
        </h1>
        <p className="font-sans text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Submit your desired project parameters below. We provide immediate responses, complete confidentiality, and a complimentary custom design blueprint consult.
        </p>
      </section>

      {/* 2. Main Contact Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Informative Side columns */}
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-4">
              <span className="font-mono text-xs font-black uppercase text-blue-600 tracking-wider">
                Direct Communication Channels
              </span>
              <h2 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                Why businesses choose Nexora Studio
              </h2>
              <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
                We respect your time. We do not engage in multiple generic sales calls. You connect directly with the web developers and UI designers responsible for your final digital success.
              </p>
            </div>

            {/* Direct details lists */}
            <div className="space-y-6">
              {[
                {
                  title: "Direct WhatsApp Support",
                  desc: "Connect instantly with our lead technical constructor. Perfect for brief inquiries and project reviews.",
                  detail: settings.whatsappNumber,
                  link: `https://wa.me/${formattedWhatsApp}`,
                  icon: Phone,
                  color: "text-emerald-600 bg-emerald-50"
                },
                {
                  title: "General & Enterprise Mail",
                  desc: "Submit comprehensive contract guidelines, RFP documents, or request custom NDA processing.",
                  detail: settings.emailAddress,
                  link: `mailto:${settings.emailAddress}`,
                  icon: Mail,
                  color: "text-blue-600 bg-blue-50"
                },
                {
                  title: "Standard SLA Hours",
                  desc: "Our global distributed constructor core is active 6 days a week to guarantee high speed shipping.",
                  detail: "Monday - Saturday: 08:00 AM - 18:00 PM EST",
                  icon: Clock,
                  color: "text-slate-600 bg-slate-50"
                }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-5 bg-slate-50/50 border border-slate-100 rounded-2xl group hover:bg-slate-50 transition-colors">
                  <div className={`p-3 rounded-xl h-11 w-11 flex items-center justify-center shrink-0 ${item.color} group-hover:scale-105 transition-transform`}>
                    <item.icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-1 flex-1">
                    <h3 className="font-sans text-base font-bold text-slate-900">{item.title}</h3>
                    <p className="font-sans text-xs text-slate-500 leading-relaxed pr-2">{item.desc}</p>
                    {item.link ? (
                      <a
                        href={item.link}
                        target={item.link.startsWith("http") ? "_blank" : "_self"}
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 font-sans text-xs font-bold text-blue-600 hover:text-slate-900 mt-2 hover:translate-x-0.5 transition-transform"
                      >
                        <span>{item.detail}</span>
                        <CornerDownRight className="h-3 w-3" />
                      </a>
                    ) : (
                      <p className="font-sans text-xs font-bold text-slate-800 mt-2">{item.detail}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Credibility pointers */}
            <div className="p-6 border border-slate-100 bg-blue-50/20 rounded-2xl flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-sans text-xs font-bold text-slate-950">Strict Strategy NDAs Available</p>
                <p className="font-sans text-[11.5px] text-slate-500 leading-relaxed">
                  We treat competitor and market intelligence with utmost caution. If your company requires a pre-screening NDA draft before outlining project models, simply notify us over email.
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Contact Form integration */}
          <div className="lg:col-span-7">
            <ContactForm settings={settings} />
          </div>

        </div>
      </section>

    </div>
  );
}
