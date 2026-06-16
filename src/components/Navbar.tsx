import React, { useState, useEffect } from "react";
import Logo from "./Logo";
import { Menu, X, ArrowUpRight, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  currentRoute: string;
  setRoute: (route: string) => void;
}

export default function Navbar({ currentRoute, setRoute }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll visibility
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", route: "#/" },
    { name: "Services", route: "#/services" },
    { name: "Portfolio", route: "#/portfolio" },
    { name: "Process", route: "#/process" },
    { name: "About", route: "#/about" },
    { name: "FAQ", route: "#/faq" },
    { name: "Contact", route: "#/contact" }
  ];

  const handleNavClick = (route: string) => {
    setRoute(route);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isActive = (route: string) => {
    if (route === "#/") {
      return currentRoute === "#/" || currentRoute === "";
    }
    return currentRoute.startsWith(route);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-slate-100 shadow-sm py-3.5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-12 items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#/")}
            className="flex items-center cursor-pointer focus:outline-none"
            aria-label="Nexora Studio Home"
          >
            <Logo />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1.5 lg:gap-3 bg-slate-50 border border-slate-100 p-1 rounded-full px-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.route)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full cursor-pointer transition-all duration-250 ${
                  isActive(link.route)
                    ? "text-blue-600 bg-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100/50"
                }`}
              >
                {link.name}
              </button>
            ))}
          </nav>

          {/* CTA & Mobile trigger */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNavClick("#/contact")}
              className="hidden sm:inline-flex items-center gap-2 bg-slate-900 text-white text-xs lg:text-sm font-semibold rounded-full px-5 py-2.5 shadow-sm hover:bg-blue-600 hover:scale-[1.02] focus:scale-[0.98] transition-all cursor-pointer"
            >
              Consultation
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex md:hidden items-center justify-center p-2 rounded-md text-slate-700 hover:text-blue-600 hover:bg-slate-100 focus:outline-none h-11 w-11 transition-all cursor-pointer"
              aria-expanded={isOpen}
              id="mobile-menu-trigger"
            >
              {isOpen ? <X className="h-6 w-6 animate-spin-once" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden border-b border-slate-100 bg-white/95 backdrop-blur-lg overflow-hidden shadow-lg"
            id="mobile-navigation-panel"
          >
            <div className="space-y-1.5 px-4 pt-3 pb-6 border-t border-slate-50">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => handleNavClick(link.route)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-all cursor-pointer ${
                    isActive(link.route)
                      ? "text-blue-600 bg-blue-50/70"
                      : "text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  {link.name}
                  {isActive(link.route) && (
                    <div className="h-2 w-2 rounded-full bg-blue-600"></div>
                  )}
                </button>
              ))}
              <div className="pt-4 border-t border-slate-100">
                <button
                  onClick={() => handleNavClick("#/contact")}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 px-4 text-center text-sm font-semibold text-white shadow-xs hover:bg-blue-700 transition"
                >
                  Get a Free Consultation
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
