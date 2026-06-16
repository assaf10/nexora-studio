import React, { useEffect, useState } from "react";
import { getProjects } from "../lib/cms";
import { Project } from "../types";
import { ArrowLeft, ArrowRight, ExternalLink, Calendar, CheckSquare, Layers, Sparkles, ServerCrash, Trophy } from "lucide-react";
import { motion } from "motion/react";

interface ProjectDetailsProps {
  currentRoute: string;
  setRoute: (route: string) => void;
}

export default function ProjectDetails({ currentRoute, setRoute }: ProjectDetailsProps) {
  const [project, setProject] = useState<Project | null>(null);
  const [nextProject, setNextProject] = useState<Project | null>(null);

  // Parse project id from currentRoute (e.g. "#/project/casablanca-dental-clinic")
  useEffect(() => {
    const rawId = currentRoute.replace("#/project/", "");
    const projects = getProjects();
    const currentProj = projects.find((p) => p.id === rawId);

    if (currentProj) {
      setProject(currentProj);
      
      // Calculate next project for navigation
      const currentIndex = projects.findIndex((p) => p.id === rawId);
      const nextIndex = (currentIndex + 1) % projects.length;
      setNextProject(projects[nextIndex]);
    } else {
      setProject(null);
      setNextProject(null);
    }
  }, [currentRoute]);

  const handleBackToPortfolio = () => {
    setRoute("#/portfolio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNextProject = (nextId: string) => {
    setRoute(`#/project/${nextId}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!project) {
    return (
      <div className="pt-40 pb-20 text-center space-y-6" id="project-not-found-container">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-50 text-red-600 border border-red-100">
          <ServerCrash className="h-6 w-6" />
        </div>
        <h2 className="font-sans text-2xl font-extrabold text-slate-900">Case Study Not Found</h2>
        <p className="font-sans text-sm text-slate-500 max-w-sm mx-auto leading-relaxed">
          The requested portfolio project has either been modified or deleted. Please check the gallery for current items.
        </p>
        <div>
          <button
            onClick={handleBackToPortfolio}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-xl transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <article className="pt-28 pb-20 space-y-20" id={`case-study-view-${project.id}`}>
      
      {/* 1. Project Hero Banner Container */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back link */}
        <button
          onClick={handleBackToPortfolio}
          className="group inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-blue-600 cursor-pointer focus:outline-none transition-colors"
        >
          <ArrowLeft className="h-4 w-4 transform transition-transform group-hover:-translate-x-1" />
          <span>Back to Case Studies</span>
        </button>

        <div className="space-y-4">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50/70 inline-block px-3 py-1 rounded-full border border-blue-100/50">
            {project.category}
          </div>
          <h1 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
            {project.title}
          </h1>
          <p className="font-sans text-base sm:text-lg text-slate-500 max-w-3xl leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Hero image showcase */}
        <div className="relative aspect-3/2 sm:aspect-21/9 w-full rounded-3xl overflow-hidden border border-slate-100 shadow-lg bg-slate-100">
          <img
            src={project.coverImage}
            alt={`${project.title} master cover`}
            className="h-full w-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 2. Overview and Metadata grid */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-10 border-t border-slate-100">
          
          {/* Detailed Sidebar Metrics */}
          <div className="bg-slate-50 border border-slate-100 p-6 sm:p-8 rounded-2xl h-fit space-y-6">
            <h3 className="font-sans text-sm font-bold tracking-wider text-slate-900 uppercase">
              Project Specification
            </h3>
            <div className="space-y-4 text-xs font-medium">
              <div>
                <p className="text-slate-400 font-mono uppercase tracking-wider mb-1">Brand Client</p>
                <p className="text-slate-800 text-sm font-bold">{project.client}</p>
              </div>
              <div>
                <p className="text-slate-400 font-mono uppercase tracking-wider mb-1">Target Sector</p>
                <p className="text-slate-800 text-sm font-bold">{project.category}</p>
              </div>
              <div>
                <p className="text-slate-400 font-mono uppercase tracking-wider mb-1">Stack Deployed</p>
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[10px] bg-white border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
              {project.url && (
                <div className="pt-4 border-t border-slate-200/80">
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-slate-900 hover:bg-blue-600 text-white font-bold text-xs py-3 px-4 shadow-sm transition"
                    id={`live-preview-link-${project.id}`}
                  >
                    <span>View Deployed App</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Project Details Main Overview */}
          <div className="lg:col-span-2 space-y-8">
            <div className="space-y-3.5">
              <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-slate-400">
                01 / Project Overview
              </h2>
              <p className="font-sans text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                {project.overview}
              </p>
            </div>

            {/* Results Callout Card */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-6 flex flex-col sm:flex-row gap-5 items-center">
              <div className="h-12 w-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Trophy className="h-6 w-6" />
              </div>
              <div className="space-y-1 text-center sm:text-left">
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-emerald-600">
                  Project Outcomes Highlight
                </p>
                <p className="font-sans text-sm sm:text-base font-bold text-emerald-950 leading-snug">
                  {project.results}
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Challenge vs. Solution Section */}
      <section className="bg-slate-50 py-16 border-y border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12">
          
          {/* Challenge Box */}
          <div className="space-y-4">
            <div className="font-mono text-xs font-black uppercase text-red-500 tracking-wider">
              The Friction
            </div>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              The Core Architecture Challenge
            </h2>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              {project.challenge}
            </p>
          </div>

          {/* Solution Box */}
          <div className="space-y-4 border-t md:border-t-0 md:border-l border-slate-200 pt-8 md:pt-0 md:pl-12">
            <div className="font-mono text-xs font-black uppercase text-emerald-600 tracking-wider">
              Our Integration
            </div>
            <h2 className="font-sans text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              The Bespoke Engineered Solution
            </h2>
            <p className="font-sans text-sm text-slate-500 leading-relaxed">
              {project.solution}
            </p>
          </div>

        </div>
      </section>

      {/* 4. Notable Features Column */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">
            02 / Functional Modules
          </h2>
          <p className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Key digital modules we implemented
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.features.map((feat, index) => (
            <div
              key={index}
              className="flex items-start gap-3.5 p-5 bg-white border border-slate-100 rounded-2xl shadow-xs"
            >
              <div className="h-6 w-6 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                <CheckSquare className="h-4 w-4" strokeWidth={2.5} />
              </div>
              <p className="font-sans text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed">
                {feat}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Custom Image Showcase Gallery */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="space-y-3">
          <h2 className="font-sans text-xs font-bold uppercase tracking-widest text-blue-600">
            03 / Screen Walkthroughs
          </h2>
          <p className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Comprehensive Interface Visual Gallery
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {project.gallery.map((imgUrl, idx) => (
            <div
              key={idx}
              className="group relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm bg-slate-50 aspect-4/3"
            >
              <img
                src={imgUrl}
                alt={`${project.title} walkthrough ${idx + 1}`}
                className="h-full w-full object-cover object-center transform transition duration-500 hover:scale-103"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 6. Creative Next Case Study Navigation */}
      {nextProject && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 border-t border-slate-100 pt-16">
          <div className="relative rounded-3xl bg-slate-900 text-white p-8 sm:p-12 overflow-hidden border border-slate-800">
            <div className="absolute inset-0 bg-radial from-blue-700/10 via-transparent to-transparent opacity-60 pointer-events-none"></div>
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="space-y-4 max-w-lg">
                <span className="font-mono text-xs font-bold uppercase tracking-widest text-blue-400">
                  Up Next
                </span>
                <h3 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight">
                  {nextProject.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {nextProject.description}
                </p>
              </div>

              <button
                onClick={() => handleNextProject(nextProject.id)}
                className="group inline-flex items-center gap-2 rounded-full bg-white text-slate-950 font-bold text-xs px-6 py-4 hover:bg-blue-600 hover:text-white transition-all duration-300 shadow-md shrink-0 cursor-pointer"
                aria-label={`Advance to next project ${nextProject.title}`}
              >
                <span>Read Next Case Study</span>
                <ArrowRight className="h-4.5 w-4.5 transform transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </section>
      )}

    </article>
  );
}
