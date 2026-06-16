import React, { useState } from "react";
import { FAQS } from "../data";
import { ChevronDown, HelpCircle, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface FAQProps {
  setRoute: (route: string) => void;
}

export default function FAQ({ setRoute }: FAQProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    if (activeIndex === index) {
      setActiveIndex(null);
    } else {
      setActiveIndex(index);
    }
  };

  return (
    <div className="pt-32 pb-20 space-y-20" id="faq-page-container">
      
      {/* 1. Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
          Frequently Answered
        </h2>
        <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 max-w-3xl mx-auto leading-tight">
          Clear Solutions for Your Web Questions
        </h1>
        <p className="font-sans text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Everything you need to know about our web build cycles, visual strategy, hosting configurations, revisions, and custom features.
        </p>
      </section>

      {/* 2. Interactive Accordion List */}
      <section className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="space-y-4" id="faq-accordions-container">
          {FAQS.map((faq, index) => {
            const isOpen = activeIndex === index;

            return (
              <div
                key={index}
                className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen
                    ? "bg-blue-50/20 border-blue-200"
                    : "bg-white border-slate-100 hover:border-slate-200"
                }`}
              >
                {/* Accordion Trigger Header */}
                <button
                  type="button"
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between text-left p-5 sm:p-6 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  id={`faq-accordion-trigger-${index}`}
                >
                  <span className="font-sans text-sm sm:text-base font-bold text-slate-900 pr-4">
                    {faq.question}
                  </span>
                  <div
                    className={`h-7 w-7 rounded-full bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 border border-slate-100 transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-blue-600 text-white border-blue-600" : ""
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {/* Accordion Content Block */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-5 sm:p-6 pt-0 border-t border-slate-100/50 text-slate-500 text-xs sm:text-sm leading-relaxed space-y-3">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Help Contact Callout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-50 rounded-3xl p-8 sm:p-10 border border-slate-100 max-w-3xl mx-auto flex flex-col sm:flex-row items-center gap-6 justify-between">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0 mt-0.5">
              <MessageSquare className="h-5 w-5" />
            </div>
            <div className="space-y-1">
              <h4 className="font-sans text-base font-bold text-slate-900">
                Have a specialized technical question?
              </h4>
              <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-sm leading-relaxed">
                Connect directly with our web engineering team to discuss specialized integration capabilities, database setups, and custom structures.
              </p>
            </div>
          </div>
          <button
            onClick={() => { setRoute("#/contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs px-5 py-3 transition cursor-pointer shrink-0"
          >
            Ask a Specialist
          </button>
        </div>
      </section>

    </div>
  );
}
