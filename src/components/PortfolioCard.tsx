import React from "react";
import { Project } from "../types";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

interface PortfolioCardProps {
  key?: React.Key;
  project: Project;
  onSelect: (id: string) => void;
}

export default function PortfolioCard({ project, onSelect }: PortfolioCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative flex flex-col bg-white border border-slate-100 rounded-3xl overflow-hidden hover:shadow-xl hover:border-slate-200/80 transition-all duration-300 h-full"
      id={`portfolio-card-${project.id}`}
    >
      {/* Thumbnail and Cover Container */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
        <img
          src={project.coverImage || "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"}
          alt={`${project.title} cover`}
          className="h-full w-full object-cover object-center transform transition-transform duration-500 scale-100 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Subtle Category Badge */}
        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-xs px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-slate-900 shadow-sm border border-slate-100">
          {project.category}
        </div>
      </div>

      {/* Card Content Description */}
      <div className="flex flex-col flex-1 p-6 sm:p-7 justify-between">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-sans text-xl font-bold tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors">
              {project.title}
            </h3>
            <div className="p-1 rounded-full bg-slate-50 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all self-start mt-0.5">
              <ArrowUpRight className="h-4.5 w-4.5" />
            </div>
          </div>
          <p className="font-sans text-sm text-slate-500 leading-relaxed line-clamp-3">
            {project.description}
          </p>
        </div>

        {/* Technologies & Trigger footer */}
        <div className="mt-6 pt-5 border-t border-slate-50 space-y-4">
          {/* Tag row */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="font-mono text-[10px] font-medium bg-slate-50 border border-slate-100 text-slate-500 px-2.5 py-0.5 rounded-md"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="font-mono text-[10px] font-semibold text-slate-400 bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded-md">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>

          <button
            onClick={() => onSelect(project.id)}
            className="w-full text-center py-2.5 text-xs font-bold text-slate-800 bg-slate-50 border border-slate-100 rounded-xl group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all cursor-pointer"
            aria-label={`View ${project.title} Case Study`}
          >
            Explore Case Study
          </button>
        </div>
      </div>
    </motion.div>
  );
}
