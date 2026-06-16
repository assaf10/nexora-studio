import React from "react";
import { Star, ShieldCheck, Zap, Users, Compass, ChevronRight } from "lucide-react";
import { motion } from "motion/react";

interface AboutProps {
  setRoute: (route: string) => void;
}

export default function About({ setRoute }: AboutProps) {
  const values = [
    {
      title: "Obsessive Performance",
      desc: "Every script, image, and component is optimized to render instantly, holding maximum attention and decreasing client bounce thresholds.",
      icon: Zap,
      color: "text-amber-600 bg-amber-50"
    },
    {
      title: "Absolute Authenticity",
      desc: "We do not deal in cookie-cutter designs or filler stock libraries. We compose bespoke assets and custom typographic structures that feel elite.",
      icon: ShieldCheck,
      color: "text-blue-600 bg-blue-50"
    },
    {
      title: "Data and Metrics Integration",
      desc: "A beautiful design without results is a commercial loss. We anchor layouts around customer acquisition, smart forms, and analytics.",
      icon: Star,
      color: "text-emerald-600 bg-emerald-50"
    },
    {
      title: "Continuous Refinement",
      desc: "We provide professional maintenance, search optimization support, and iterative audits to ensure your platform remains a market champion.",
      icon: Users,
      color: "text-cyan-600 bg-cyan-50"
    }
  ];

  return (
    <div className="pt-32 pb-20 space-y-24" id="about-page-container">
      
      {/* 1. Introductory Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-4">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
            About Nexora Studio
          </span>
          <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
            We Build Websites That Build Commercial Trust
          </h1>
        </div>

        <div className="relative aspect-video max-h-96 w-full rounded-3xl overflow-hidden shadow-lg border border-slate-100 bg-slate-50">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80"
            alt="Nexora team abstract office blueprint"
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 2. Overview Paragraph block */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6 text-center sm:text-left">
        <p className="font-sans text-lg sm:text-xl text-slate-700 leading-relaxed font-semibold">
          Nexora Studio is a digital web design studio focused on creating modern websites that help businesses build credibility, improve their online presence and generate new opportunities.
        </p>
        <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed">
          We understand that in the modern digital marketplace, your website is often the first and most critical touchpoint for prospective clients. A slow, outdated, or confusing layout immediately transfers doubt onto your operational capabilities. At Nexora Studio, we combine precise visual layout craftsmanship, modern search-engine signals, and fast client-onboarding intakes to make your digital representation match your tier of expertise.
        </p>
      </section>

      {/* 3. Mission & Vision */}
      <section className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          <div className="space-y-4">
            <div className="h-10 w-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="font-sans text-2xl font-extrabold text-slate-900 tracking-tight">Our Mission</h2>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              To dismantle low-quality web templates and cheap design shortcuts. We provide professional local firms and healthcare practitioners with elite, accessible, and high-speed web products that command local market authority and optimize core lead conversion rates.
            </p>
          </div>

          <div className="space-y-4">
            <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center">
              <Users className="h-5 w-5" />
            </div>
            <h2 className="font-sans text-2xl font-extrabold text-slate-900 tracking-tight">Our Vision</h2>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              To be the premier digital design partner for emerging enterprises. We empower our clients by equipping them with the fast-loading, highly persistent administrative tools they need to control, refine, and supercharge their digital portfolio layouts without writing a single line of complex code.
            </p>
          </div>

        </div>
      </section>

      {/* 4. Core Values Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-wider text-blue-600">Our Foundation</h2>
          <p className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Our Core Operational Principles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              className="flex gap-4 p-6 bg-white border border-slate-100 rounded-2xl group hover:shadow-md transition-all"
            >
              <div className={`p-3 rounded-xl h-11 w-11 flex items-center justify-center shrink-0 ${v.color}`}>
                <v.icon className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-sans text-base font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                  {v.title}
                </h3>
                <p className="font-sans text-xs text-slate-500 leading-relaxed">
                  {v.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. Team CTA Callout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden border border-slate-900">
          <div className="space-y-2 relative z-10">
            <h3 className="font-sans text-lg font-bold text-white flex items-center gap-2">
              <span>Are you looking to rebuild your company website?</span>
            </h3>
            <p className="font-sans text-xs text-slate-400 max-w-xl leading-relaxed">
              Receive a completely free analysis of your competitor sites, structural suggestions, and a custom pricing quote. Let us build a web presence that turns clicks into clients.
            </p>
          </div>
          <button
            onClick={() => { setRoute("#/contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-6 py-3.5 shadow-sm transition-all shrink-0 cursor-pointer relative z-10"
          >
            Connect With Our Specialists
          </button>
        </div>
      </section>

    </div>
  );
}
