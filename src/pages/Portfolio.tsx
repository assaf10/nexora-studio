import React, { useState, useEffect } from "react";
import { getProjects } from "../lib/cms";
import { Project } from "../types";
import PortfolioCard from "../components/PortfolioCard";
import { Layers, HelpCircle, LayoutGrid, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface PortfolioProps {
  setRoute: (route: string) => void;
}

export default function Portfolio({ setRoute }: PortfolioProps) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    // Sourced dynamically from local CMS state
    setProjects(getProjects());
  }, []);

  // Derive unique categories dynamically
  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((p) => p.category === selectedCategory);

  const handleSelectProject = (id: string) => {
    setRoute(`#/project/${id}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="pt-32 pb-20 space-y-16" id="portfolio-page-container">
      
      {/* 1. Page Header */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <h2 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
          Case Studies
        </h2>
        <h1 className="font-sans text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight max-w-3xl mx-auto">
          Websites Built to Command Authority & Create Results
        </h1>
        <p className="font-sans text-base sm:text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
          Explore realistic, production-grade portfolios we engineered to address complex business friction, slow speed thresholds, and poor digital conversion rates.
        </p>
      </section>

      {/* 2. Categorization Filters */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2 border-b border-slate-100 pb-6">
          <div className="flex items-center gap-2 mr-2 text-slate-400 font-medium text-xs font-mono uppercase tracking-wider hidden sm:flex">
            <LayoutGrid className="h-4 w-4" />
            <span>Category:</span>
          </div>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer transition-all ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-md shadow-blue-100 scale-102"
                  : "bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-950"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 3. Portfolio Card Grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-24 space-y-4 bg-slate-50 border border-slate-100/80 rounded-3xl max-w-xl mx-auto">
            <Layers className="h-12 w-12 text-slate-300 mx-auto" />
            <h3 className="font-sans text-lg font-bold text-slate-800">No Projects Found</h3>
            <p className="font-sans text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              It seems there are currently no projects entered under this category. Access the Admin CMS Dashboard below to add custom layout elements dynamically!
            </p>
            <div className="pt-2">
              <button
                onClick={() => setRoute("#/admin")}
                className="px-4 py-2 text-xs font-mono font-bold bg-slate-900 text-white rounded-lg hover:bg-blue-600 transition"
              >
                Go to Admin CMS
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                onSelect={handleSelectProject}
              />
            ))}
          </div>
        )}
      </section>

      {/* 4. Bottom Promotional Callout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-blue-50 border border-blue-100/50 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-sans text-lg font-bold text-slate-900 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-blue-600 animate-pulse" />
              <span>Looking for a custom specialized web layout?</span>
            </h3>
            <p className="font-sans text-xs sm:text-sm text-slate-500 max-w-xl leading-relaxed">
              Whether you are looking to design complex calculation panels, interactive property maps, clinic patient scheduling systems or professional booking catalogs, we can engineer it.
            </p>
          </div>
          <button
            onClick={() => { setRoute("#/contact"); window.scrollTo({ top: 0, behavior: "smooth" }); }}
            className="rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs px-6 py-3.5 shadow-sm transition-all shrink-0 cursor-pointer"
          >
            Request Free Blueprint Outline
          </button>
        </div>
      </section>

    </div>
  );
}
