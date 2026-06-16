import React from "react";
import Logo from "./Logo";
import { Phone, Mail, MapPin, ExternalLink, HelpCircle, ShieldAlert } from "lucide-react";
import { AdminSettings } from "../types";

interface FooterProps {
  setRoute: (route: string) => void;
  settings: AdminSettings;
}

export default function Footer({ setRoute, settings }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (route: string) => {
    setRoute(route);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formattedWhatsApp = settings.whatsappNumber.replace(/[^0-9+]/g, "");

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-slate-900" id="global-footer">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Logo & Info column */}
          <div className="flex flex-col gap-5">
            <button
              onClick={() => handleLinkClick("#/")}
              className="flex items-start self-start text-left focus:outline-none cursor-pointer"
            >
              <Logo className="invert brightness-0 filter" />
            </button>
            <p className="text-sm text-slate-400 max-w-xs mt-2">
              Nexora Studio specializes in crafting premium, high-speed, conversion-focused web systems that turn local and national businesses into trusted local market leaders.
            </p>
            {/* Social Icons list */}
            <div className="flex items-center gap-3 mt-1">
              {settings.facebookUrl && (
                <a
                  href={settings.facebookUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 justify-center rounded-lg bg-slate-900 hover:bg-blue-600 hover:text-white transition-all h-9 w-9 flex items-center group"
                >
                  <span className="text-xs font-bold font-sans">Fb</span>
                </a>
              )}
              {settings.twitterUrl && (
                <a
                  href={settings.twitterUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 justify-center rounded-lg bg-slate-900 hover:bg-blue-600 hover:text-white transition-all h-9 w-9 flex items-center"
                >
                  <span className="text-xs font-bold font-sans">Tw</span>
                </a>
              )}
              {settings.instagramUrl && (
                <a
                  href={settings.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 justify-center rounded-lg bg-slate-900 hover:bg-blue-600 hover:text-white transition-all h-9 w-9 flex items-center"
                >
                  <span className="text-xs font-bold font-sans">Ig</span>
                </a>
              )}
              {settings.linkedinUrl && (
                <a
                  href={settings.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 justify-center rounded-lg bg-slate-900 hover:bg-blue-600 hover:text-white transition-all h-9 w-9 flex items-center"
                >
                  <span className="text-xs font-bold font-sans">In</span>
                </a>
              )}
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-5">
              Quick Links
            </h4>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Home", path: "#/" },
                { label: "Services", path: "#/services" },
                { label: "Portfolio Work", path: "#/portfolio" },
                { label: "Our Process", path: "#/process" },
                { label: "About Agency", path: "#/about" },
                { label: "Frequently Asked", path: "#/faq" },
                { label: "Contact Inquiry", path: "#/contact" }
              ].map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.path)}
                    className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-5">
              Services
            </h4>
            <ul className="space-y-3.5 text-sm">
              {[
                { label: "Business Websites", id: "business-websites" },
                { label: "Medical Websites", id: "medical-websites" },
                { label: "Landing Pages", id: "landing-pages" },
                { label: "Website Redesign", id: "website-redesign" },
                { label: "Custom Solutions", id: "custom-web-solutions" }
              ].map((service) => (
                <li key={service.label}>
                  <button
                    onClick={() => handleLinkClick("#/services")}
                    className="hover:text-blue-400 transition-colors cursor-pointer text-left focus:outline-none"
                  >
                    {service.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact details column */}
          <div>
            <h4 className="text-white text-sm font-semibold tracking-wider uppercase mb-5">
              Contact Information
            </h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <Mail className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${settings.emailAddress}`}
                  className="hover:text-blue-400 transition-all text-slate-300 break-all"
                >
                  {settings.emailAddress}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-cyan-500 shrink-0 mt-0.5" />
                <a
                  href={`https://wa.me/${formattedWhatsApp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-blue-400 transition-all text-slate-300"
                >
                  {settings.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <span className="text-slate-300">
                  Global Remote Agency
                  <br />
                  Silicon Valley &middot; London &middot; Remote
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright bar */}
        <div className="mt-12 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium">
          <p className="text-slate-500">
            &copy; {currentYear} Nexora Studio. All rights reserved. Made for professional trust.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleLinkClick("#/faq")}
              className="hover:text-blue-400 transition cursor-pointer text-slate-500"
            >
              Privacy & terms
            </button>
            <span className="text-slate-800">&middot;</span>
            <button
              onClick={() => handleLinkClick("#/admin")}
              className="flex items-center gap-1.5 hover:text-blue-400 transition cursor-pointer text-slate-400 bg-slate-900 border border-slate-800 rounded-md px-2.5 py-1"
              id="footer-admin-link"
              aria-label="Admin CMS Console"
            >
              <ShieldAlert className="h-3.5 w-3.5 text-blue-500" />
              <span>Agency Admin Panel</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
