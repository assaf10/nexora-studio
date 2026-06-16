import React, { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle, Flame, Monitor, Zap, Search, ChevronRight, CornerDownRight, ArrowRight } from "lucide-react";
import { Project, Service, AdminSettings } from "../types";
import { getProjects } from "../lib/cms";
import PortfolioCard from "../components/PortfolioCard";
import { motion } from "motion/react";

interface HomeProps {
  setRoute: (route: string) => void;
  services: Service[];
  settings: AdminSettings;
}

export default function Home({ setRoute, services, settings }: HomeProps) {
  const [featuredProjects, setFeaturedProjects] = useState<Project[]>([]);

  // Load featured projects dynamically from our local CMS storage
  useEffect(() => {
    const allProjects = getProjects();
    const featured = allProjects.filter((p) => p.featured === true);
    // Fallback to first 3 if none flagged featured
    if (featured.length === 0) {
      setFeaturedProjects(allProjects.slice(0, 3));
    } else {
      setFeaturedProjects(featured);
    }
  }, []);

  const handleConsultation = () => {
    setRoute("#/contact");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleWork = () => {
    setRoute("#/portfolio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="space-y-24 pb-20" id="home-page-container">
      
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden bg-radial from-blue-50/20 via-transparent to-transparent">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          
          {/* Elite Mini Badge Trigger */}
          <div className="mx-auto inline-flex items-center gap-1.5 bg-blue-50 border border-blue-100/80 px-4.5 py-1.5 rounded-full text-blue-600 font-sans text-xs font-bold leading-normal">
            <Flame className="h-3.5 w-3.5 fill-blue-600/15" />
            <span>Premium Web Architecture Studio</span>
          </div>

          <h1 className="mx-auto max-w-4xl font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] sm:leading-[1.12]">
            Websites That Help Businesses{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
              Build Trust
            </span>{" "}
            and Get More Clients
          </h1>

          <p className="mx-auto max-w-2xl font-sans text-base sm:text-lg text-slate-500 leading-relaxed">
            Nexora Studio designs and develops modern, fast and conversion-focused websites for clinics, law firms, construction companies and local businesses.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-3.5 justify-center max-w-md mx-auto px-4">
            <button
              onClick={handleConsultation}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 text-white text-sm font-semibold px-6 py-4 shadow-md hover:bg-blue-700 active:scale-98 cursor-pointer transition-all"
              id="hero-cta-consultation"
            >
              Get a Free Consultation
              <ArrowUpRight className="h-4.5 w-4.5" />
            </button>
            <button
              onClick={handleWork}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-slate-50 border border-slate-200 text-slate-800 text-sm font-semibold px-6 py-4 hover:bg-slate-100 hover:text-slate-950 active:scale-98 cursor-pointer transition-all"
              id="hero-cta-portfolio"
            >
              View Our Work
            </button>
          </div>

          {/* Social Proof Stats */}
          <div className="pt-10 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-slate-100">
            {[
              { value: "100%", label: "Satisfaction Rate" },
              { value: "4.8x", label: "Average Conversion Gain" },
              { value: "<1.2s", label: "Load Time Performance" },
              { value: "150k+", label: "Leads Generated" }
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <p className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">{stat.value}</p>
                <p className="font-sans text-xs text-slate-400 uppercase font-semibold tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 2. Trust Section (Grid-aligned Key Values) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-y border-slate-100 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              title: "Custom Website Design",
              desc: "100% bespoke interfaces built specifically layout-by-layout around your unique company brand elements. Zero low-grade templates.",
              icon: Monitor,
              color: "text-blue-600 bg-blue-50"
            },
            {
              title: "Mobile Responsive",
              desc: "Engineered mobile-first to ensure pixel-perfect readability and touch target execution across cellular, iPad, or desktop formats.",
              icon: Zap,
              color: "text-cyan-600 bg-cyan-50"
            },
            {
              title: "Fast Loading",
              desc: "Lightweight clean React/TS components load instantly (under 1.5 seconds) ensuring client attention remains entirely on page CTAs.",
              icon: Flame,
              color: "text-amber-600 bg-amber-50"
            },
            {
              title: "SEO Ready",
              desc: "Structured semantic HTML with pre-configured schemas, fast loads and SEO hierarchies to guarantee ranking dominance in local search queries.",
              icon: Search,
              color: "text-emerald-600 bg-emerald-50"
            }
          ].map((val, i) => (
            <div key={i} className="flex gap-4 group">
              <div className={`p-3 rounded-2xl h-12 w-12 flex items-center justify-center shrink-0 ${val.color} group-hover:scale-105 transition-all`}>
                <val.icon className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="font-sans text-base font-bold text-slate-900 tracking-tight">{val.title}</h3>
                <p className="font-sans text-xs text-slate-500 leading-relaxed">{val.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Featured Services Preview Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Core Expertise</h2>
            <p className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              High-performance solutions tailored to your sector
            </p>
          </div>
          <button
            onClick={() => { setRoute("#/services"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="group flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-slate-900 transition-colors cursor-pointer focus:outline-none"
          >
            <span>Explore All Services</span>
            <ChevronRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {services.slice(0, 3).map((serv) => (
            <div
              key={serv.id}
              className="group flex flex-col p-6 sm:p-8 bg-slate-50 rounded-3xl border border-transparent hover:bg-white hover:border-slate-100 hover:shadow-lg transition-all duration-300"
            >
              <h3 className="font-sans text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors mt-2">
                {serv.title}
              </h3>
              <p className="font-sans text-sm text-slate-500 leading-relaxed mt-3 flex-1 mb-6">
                {serv.description}
              </p>
              <div className="flex flex-col gap-2 pt-4 border-t border-slate-100">
                {serv.features.slice(0, 2).map((feat, index) => (
                  <div key={index} className="flex items-center gap-2 text-xs text-slate-600 font-medium">
                    <CheckCircle className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Featured Projects Preview */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
          <div className="space-y-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-blue-600">Featured Case Studies</h2>
            <p className="font-sans text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Website designs producing actual client results
            </p>
          </div>
          <button
            onClick={() => { setRoute("#/portfolio"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="group flex items-center gap-1 text-sm font-bold text-blue-600 hover:text-slate-900 transition-colors cursor-pointer focus:outline-none"
          >
            <span>View Full Portfolio</span>
            <ChevronRight className="h-4 w-4 transform transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((proj) => (
            <PortfolioCard
              key={proj.id}
              project={proj}
              onSelect={(id) => {
                setRoute(`#/project/${id}`);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          ))}
        </div>
      </section>

      {/* 5. Process Flow Synopsis */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-12 position-relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-8 border-b border-slate-800">
          <div className="lg:col-span-2 space-y-3">
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Our Workflow</h2>
            <p className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight">
              A meticulously calibrated roadmap built for client success
            </p>
          </div>
          <div className="flex items-center lg:justify-end">
            <button
              onClick={() => { setRoute("#/process"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 px-5 py-3 rounded-full text-sm font-semibold transition"
            >
              <span>Explore Detailed Process</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Discovery", desc: "We research and align with your customer acquisition metrics." },
            { step: "02", title: "Strategy", desc: "Setting clear paths of action for wireframes, flows, and trust content." },
            { step: "03", title: "Design & Build", desc: "Creating elite typographic layouts, visuals, and secure code." }
          ].map((item, idx) => (
            <div key={idx} className="space-y-3.5 group">
              <span className="font-mono text-xs font-black uppercase text-cyan-400 tracking-wider bg-white/5 border border-white/10 px-3 py-1 rounded-md">
                Step {item.step}
              </span>
              <h3 className="font-sans text-lg font-bold tracking-tight text-white mt-1 group-hover:text-blue-400 transition-colors">{item.title}</h3>
              <p className="font-sans text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Creative Call To Action */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-slate-950 text-white p-8 sm:p-12 overflow-hidden border border-slate-900 shadow-xl">
          {/* Decorative Grid SVG background */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="grid-pattern" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid-pattern)" />
            </svg>
          </div>

          <div className="relative z-10 max-w-3xl space-y-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-400 bg-blue-950/40 border border-blue-900/50 px-3 py-1 rounded-md">
              Secure Consultation
            </span>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
              Ready to construct a website that gets actual commercial clients?
            </h2>
            <p className="font-sans text-sm sm:text-base text-slate-400 max-w-xl leading-relaxed">
              Book a free strategy research consultation. We will map out clear structural outlines, review competitor code, and suggest an elite user intake strategy.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleConsultation}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 text-white text-sm font-semibold px-6 py-3.5 hover:bg-blue-700 active:scale-98 transition cursor-pointer"
              >
                Schedule Free Strategy Call
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9+]/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition"
              >
                WhatsApp Inquiry
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
