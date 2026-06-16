import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Portfolio from "./pages/Portfolio";
import ProjectDetails from "./pages/ProjectDetails";
import Process from "./pages/Process";
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Contact from "./pages/Contact";
import Admin from "./pages/Admin";
import { getSettings } from "./lib/cms";
import { SERVICES } from "./data";
import { AdminSettings } from "./types";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<string>("#/");
  const [cmsTrigger, setCmsTrigger] = useState<number>(0);
  const [settings, setSettings] = useState<AdminSettings>({
    whatsappNumber: "+15550199583",
    emailAddress: "hello@nexorastudio.com",
    facebookUrl: "",
    twitterUrl: "",
    instagramUrl: "",
    linkedinUrl: ""
  });

  // 1. Synchronize route on page load and listen to back/forward button events
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash || "#/";
      setCurrentRoute(hash);
      // scroll to top on hash changes
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Initial setup
    handleHashChange();

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // 2. Fetch admin settings dynamically, reacting to backoffice configurations
  useEffect(() => {
    setSettings(getSettings());
  }, [cmsTrigger]);

  const setRoute = (route: string) => {
    window.location.hash = route;
    setCurrentRoute(route);
  };

  const handleCmsUpdate = () => {
    setCmsTrigger((prev) => prev + 1);
  };

  // 3. Routing Switch Matrix
  const renderActivePage = () => {
    if (currentRoute === "#/" || currentRoute === "") {
      return <Home setRoute={setRoute} services={SERVICES} settings={settings} />;
    }
    if (currentRoute === "#/services") {
      return <Services setRoute={setRoute} services={SERVICES} settings={settings} />;
    }
    if (currentRoute === "#/portfolio") {
      return <Portfolio setRoute={setRoute} />;
    }
    if (currentRoute.startsWith("#/project/")) {
      return <ProjectDetails currentRoute={currentRoute} setRoute={setRoute} />;
    }
    if (currentRoute === "#/process") {
      return <Process setRoute={setRoute} />;
    }
    if (currentRoute === "#/about") {
      return <About setRoute={setRoute} />;
    }
    if (currentRoute === "#/faq") {
      return <FAQ setRoute={setRoute} />;
    }
    if (currentRoute === "#/contact") {
      return <Contact settings={settings} />;
    }
    if (currentRoute === "#/admin" || currentRoute === "#/admin/login") {
      return <Admin setRoute={setRoute} onCmsUpdate={handleCmsUpdate} settings={settings} />;
    }

    // Default Fallback to Home
    return <Home setRoute={setRoute} services={SERVICES} settings={settings} />;
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans transition-colors duration-300 antialiased selection:bg-blue-600 selection:text-white">
      {/* Dynamic Sticky Header */}
      <Navbar currentRoute={currentRoute} setRoute={setRoute} />

      {/* Main Page Showcase Canvas supporting exit transitions */}
      <div className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dynamic Footer with instant settings syncing */}
      <Footer setRoute={setRoute} settings={settings} />
    </div>
  );
}
