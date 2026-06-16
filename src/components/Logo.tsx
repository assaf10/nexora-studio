import React from "react";

interface LogoProps {
  className?: string;
  iconOnly?: boolean;
}

export default function Logo({ className = "", iconOnly = false }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      {/* Dynamic Geometric Overlapping Crescents creating an 'N' */}
      <div className="relative flex h-9 w-9 items-center justify-center">
        <svg
          viewBox="0 0 100 100"
          className="h-full w-full transform transition-transform duration-500 hover:rotate-12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="logoGradPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2563EB" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="logoGradSecondary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#0891B2" />
            </linearGradient>
          </defs>
          {/* First overlapping arc */}
          <path
            d="M 20,80 A 60,60 0 0,1 80,20 L 70,20 A 50,50 0 0,0 10,80 Z"
            fill="url(#logoGradPrimary)"
          />
          {/* Second overlapping arc pointing forward */}
          <path
            d="M 30,80 L 90,20 A 45,45 0 0,1 90,80 Z"
            fill="url(#logoGradSecondary)"
            opacity="0.9"
            style={{ mixBlendMode: "multiply" }}
          />
          {/* Dynamic inner structural point */}
          <circle cx="50" cy="50" r="10" fill="#FFFFFF" />
          <circle cx="50" cy="50" r="5" fill="#2563EB" />
        </svg>
      </div>

      {!iconOnly && (
        <div className="flex flex-col">
          <span className="font-sans text-xl font-extrabold tracking-tight text-slate-900 leading-none">
            Nexora<span className="text-blue-600 font-black animate-pulse">.</span>
          </span>
          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-400 mt-0.5">
            Studio
          </span>
        </div>
      )}
    </div>
  );
}
