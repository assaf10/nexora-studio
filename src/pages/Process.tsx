import React from "react";
import { Target, Map, Palette, Code, Rocket, CheckCircle2, ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS } from "../data";
import { motion } from "motion/react";

interface ProcessProps {
  setRoute: (route: string) => void;
}

const StepIconsMap: { [key: string]: any } = {
  Target: Target,
  Map: Map,
  Palette: Palette,
  Code: Code,
  Rocket: Rocket
};

export default function Process({ setRoute }: ProcessProps) {
  return (
    <div className="pt-32 pb-20 space-y-24" id="process-page-container">
      
      {/* 1. Header Hero */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-5">
        <h2 className="font-sans text-xs font-bold uppercase tracking-[0.25em] text-blue-600">
          Our Methodology
        </h2>
        <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          A Fully Transparent Website Creation Blueprint
        </h1>
        <p className="font-sans text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          We combine data analytics, structural layouts, and high-contrast typography to engineer digital web platforms that are built to perform. Here is our step-by-step approach.
        </p>
      </section>

      {/* 2. Timeline Grid Steps */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 relative pl-6 sm:pl-12 border-l-2 border-slate-100 space-y-16">
        {PROCESS_STEPS.map((step, index) => {
          const StepIcon = StepIconsMap[step.icon] || Target;

          return (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative space-y-4 group"
              id={`process-step-${step.number}`}
            >
              {/* Floating Number Hub */}
              <div className="absolute -left-12 sm:-left-[4.5rem] top-1 h-12 w-12 rounded-full bg-white border-2 border-blue-600 text-blue-600 font-mono font-black text-sm flex items-center justify-center shadow-md">
                {step.number}
              </div>

              {/* Step Header */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
                <div className="h-9 w-9 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                  <StepIcon className="h-4.5 w-4.5" />
                </div>
                <h3 className="font-sans text-2xl font-extrabold text-slate-900 tracking-tight group-hover:text-blue-600 transition-colors">
                  {step.title}
                </h3>
              </div>

              <p className="font-sans text-sm sm:text-base text-slate-500 leading-relaxed max-w-2xl">
                {step.description}
              </p>

              {/* Step Details list */}
              <div className="pt-2">
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {[
                    "SLA checkpoint validation",
                    "Dedicated strategy oversight",
                    "Weekly progress reviews",
                    "Pixel-perfect visual checks"
                  ].map((check, cIdx) => (
                    <div key={cIdx} className="flex items-center gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                      <span className="font-sans text-xs text-slate-600 font-medium">{check}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* 3. Promotional call to action block */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 relative overflow-hidden border border-slate-900">
          <div className="absolute inset-0 bg-radial from-blue-700/10 via-transparent to-transparent opacity-50"></div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <h2 className="font-sans text-3xl font-extrabold tracking-tight">
              Ready to begin step one?
            </h2>
            <p className="font-sans text-sm text-slate-400 leading-relaxed">
              We start every single project with high-fidelity competitive research and client metric evaluations. Take 2 minutes to summarize your website goals in our consultation interface.
            </p>
            <div className="pt-4">
              <button
                onClick={() => { setRoute("#/contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm px-6 py-3.5 transition shadow-md cursor-pointer"
              >
                <span>Initiate Your Discovery Call</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
