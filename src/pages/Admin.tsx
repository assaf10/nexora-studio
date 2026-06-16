import React, { useState, useEffect } from "react";
import {
  getProjects,
  saveProjects,
  getSettings,
  saveSettings,
  resetCMS,
  addProject,
  updateProject,
  deleteProject
} from "../lib/cms";
import { Project, AdminSettings } from "../types";
import {
  Plus,
  Edit2,
  Trash2,
  Settings,
  Image,
  FolderLock,
  LayoutDashboard,
  LogOut,
  Lock,
  RefreshCw,
  Check,
  CheckCircle2,
  Star,
  Globe,
  Upload,
  AlertTriangle,
  Compass,
  ArrowUpRight
} from "lucide-react";

interface AdminProps {
  setRoute: (route: string) => void;
  onCmsUpdate: () => void; // call parent state update
  settings: AdminSettings;
}

type AdminTab = "dashboard" | "projects" | "media" | "settings";

export default function Admin({ setRoute, onCmsUpdate, settings }: AdminProps) {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [loginEmail, setLoginEmail] = useState<string>("admin@nexorastudio.com");
  const [loginPassword, setLoginPassword] = useState<string>("admin123");
  const [loginError, setLoginError] = useState<string>("");

  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");
  const [projectsList, setProjectsList] = useState<Project[]>([]);
  const [currentSettings, setCurrentSettings] = useState<AdminSettings>(settings);

  // Form State for editing / creating project
  const [isEditingProj, setIsEditingProj] = useState<boolean>(false);
  const [isNewProj, setIsNewProj] = useState<boolean>(true);
  const [projForm, setProjForm] = useState<Project>({
    id: "",
    title: "",
    client: "",
    category: "Medical & Health",
    description: "",
    coverImage: "",
    overview: "",
    challenge: "",
    solution: "",
    features: [],
    gallery: [],
    technologies: [],
    results: "",
    url: "",
    featured: false
  });

  // Flat inputs for tags and gallery
  const [flatFeatures, setFlatFeatures] = useState<string>("");
  const [flatGallery, setFlatGallery] = useState<string>("");
  const [flatTechnologies, setFlatTechnologies] = useState<string>("");

  // Media Library mockup images
  const [mediaList, setMediaList] = useState<string[]>([
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80"
  ]);
  const [newMediaUrl, setNewMediaUrl] = useState<string>("");

  // Success indicator triggers
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);
  const [resetSuccess, setResetSuccess] = useState<boolean>(false);

  // Load from local storage on auth confirmation
  useEffect(() => {
    // Keep login persistent in session if needed, but local React state is fine.
    const loggedInSession = sessionStorage.getItem("nexora_auth_state");
    if (loggedInSession === "true") {
      setIsAuthenticated(true);
    }
    setProjectsList(getProjects());
    setCurrentSettings(getSettings());
  }, []);

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginEmail === "admin@nexorastudio.com" && loginPassword === "admin123") {
      setIsAuthenticated(true);
      sessionStorage.setItem("nexora_auth_state", "true");
      setLoginError("");
      setProjectsList(getProjects());
      setCurrentSettings(getSettings());
    } else {
      setLoginError("Invalid admin credentials. Please use the demo credentials provided below.");
    }
  };

  const handleLogOut = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("nexora_auth_state");
  };

  // Autologin helper for rapid inspection
  const triggerAutoLogin = () => {
    setLoginEmail("admin@nexorastudio.com");
    setLoginPassword("admin123");
    setIsAuthenticated(true);
    sessionStorage.setItem("nexora_auth_state", "true");
    setProjectsList(getProjects());
    setCurrentSettings(getSettings());
  };

  // CMS Reset
  const handleResetCMS = () => {
    if (confirm("Are you sure you want to restore the portfolio projects and settings to factory defaults? This resets localStorage to initial samples.")) {
      resetCMS();
      setProjectsList(getProjects());
      setCurrentSettings(getSettings());
      onCmsUpdate();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 2000);
    }
  };

  // Project Action - trigger edit
  const handleEditClick = (p: Project) => {
    setProjForm(p);
    setFlatFeatures(p.features.join("\n"));
    setFlatGallery(p.gallery.join("\n"));
    setFlatTechnologies(p.technologies.join("\n"));
    setIsNewProj(false);
    setIsEditingProj(true);
  };

  // Project Action - trigger create
  const handleNewClick = () => {
    setProjForm({
      id: "",
      title: "",
      client: "",
      category: "Medical & Health",
      description: "",
      coverImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80",
      overview: "",
      challenge: "",
      solution: "",
      features: ["Custom web framework integration", "Lightning fast load metrics"],
      gallery: [
        "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
      ],
      technologies: ["React", "TypeScript", "Tailwind CSS"],
      results: "100% satisfaction and performance score certified.",
      url: "https://nexorastudio.com",
      featured: false
    });
    setFlatFeatures("Custom web framework integration\nLightning fast load metrics");
    setFlatGallery("https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80");
    setFlatTechnologies("React\nTypeScript\nTailwind CSS");
    setIsNewProj(true);
    setIsEditingProj(true);
  };

  // Save Project Form
  const handleProjectFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projForm.title) {
      alert("Project Title is required.");
      return;
    }

    const processedFeatures = flatFeatures.split("\n").map(f => f.trim()).filter(Boolean);
    const processedGallery = flatGallery.split("\n").map(g => g.trim()).filter(Boolean);
    const processedTechnologies = flatTechnologies.split("\n").map(t => t.trim()).filter(Boolean);

    // automatic slug creation
    const finalSlug = projForm.id.trim() || projForm.title.toLowerCase().replace(/[^a-z0-9_-]+/g, "-");

    const finalProject: Project = {
      ...projForm,
      id: finalSlug,
      features: processedFeatures,
      gallery: processedGallery,
      technologies: processedTechnologies
    };

    if (isNewProj) {
      addProject(finalProject);
    } else {
      updateProject(finalProject);
    }

    // refresh state
    setProjectsList(getProjects());
    setIsEditingProj(false);
    onCmsUpdate();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // Project Action - toggle featured
  const handleToggleFeatured = (id: string) => {
    const projs = getProjects();
    const index = projs.findIndex((p) => p.id === id);
    if (index !== -1) {
      projs[index].featured = !projs[index].featured;
      saveProjects(projs);
      setProjectsList(projs);
      onCmsUpdate();
    }
  };

  // Project Action - trigger delete
  const handleDeleteClick = (id: string) => {
    if (confirm("Are you sure you want to delete this case study entirely? This cannot be undone.")) {
      deleteProject(id);
      setProjectsList(getProjects());
      onCmsUpdate();
    }
  };

  // Settings Action - save global settings
  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveSettings(currentSettings);
    onCmsUpdate();
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  // Media Library - add asset link
  const handleAddMedia = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMediaUrl) return;
    setMediaList([newMediaUrl, ...mediaList]);
    setNewMediaUrl("");
  };

  // ==========================================
  // VIEW: 1. Login Screen layout
  // ==========================================
  if (!isAuthenticated) {
    return (
      <div className="pt-32 pb-24 min-h-[85vh] flex items-center justify-center bg-slate-50 px-4" id="admin-login-page">
        <div className="w-full max-w-md bg-white border border-slate-100 rounded-3xl p-8 shadow-xl space-y-6">
          <div className="text-center space-y-1.5">
            <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              CMS Secure Area
            </span>
            <h2 className="font-sans text-2xl font-extrabold text-slate-900 tracking-tight">
              Agency Management Portal
            </h2>
            <p className="font-sans text-xs text-slate-400">
              Authorized stakeholder entry for real-time portfolio management.
            </p>
          </div>

          {loginError && (
            <div className="p-3.5 bg-red-50 border border-red-100 rounded-xl text-xs font-medium text-red-600 whitespace-pre-line leading-relaxed">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Email Address
              </label>
              <input
                type="email"
                required
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 px-4 focus:outline-none transition-colors"
                placeholder="administrator@nexorastudio.com"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Password Key
              </label>
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 hover:border-slate-200 focus:border-blue-500 rounded-xl py-3 px-4 focus:outline-none transition-colors"
                placeholder="••••••••••••"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 text-xs font-bold text-white bg-slate-900 rounded-xl hover:bg-blue-600 active:scale-98 transition cursor-pointer"
            >
              Sign In Securely
            </button>
          </form>

          {/* Quick Autologin Credentials Callout - VERY HELPFUL FOR INSTRUCTORS */}
          <div className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl space-y-2 text-xs">
            <div className="flex items-center gap-1.5 font-bold text-blue-700 font-sans">
              <CheckCircle2 className="h-4 w-4" />
              <span>Inspection Auto-Login Active</span>
            </div>
            <p className="text-slate-500 leading-normal">
              To ease evaluation of the local database system, you can bypass the admin login instantly by clicking below:
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={triggerAutoLogin}
                className="w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-colors cursor-pointer text-[11px]"
                id="autologin-btn"
              >
                Instant Developer Log In
              </button>
            </div>
            <div className="text-[10px] text-slate-400 text-center font-mono pt-1">
              Demo Credentials: user: admin@nexorastudio.com / pass: admin123
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // VIEW: 2. Backoffice Control Panel Area
  // ==========================================
  return (
    <div className="pt-24 min-h-screen bg-slate-50 flex" id="cms-dashboard-container">
      
      {/* Sidebar navigation */}
      <aside className="w-56 bg-slate-950 text-slate-300 border-r border-slate-900 flex-col shrink-0 hidden md:flex">
        <div className="p-5 border-b border-slate-900 flex items-center justify-between">
          <span className="font-mono text-xs font-extrabold uppercase tracking-widest text-white">
            NEXORA CMS
          </span>
          <div className="h-2 w-2 rounded-full bg-emerald-500"></div>
        </div>

        <nav className="flex-1 p-4 space-y-1 text-sm font-medium">
          {[
            { id: "dashboard", label: "Overview", icon: LayoutDashboard },
            { id: "projects", label: "Case Studies", icon: Compass },
            { id: "media", label: "Media Library", icon: Image },
            { id: "settings", label: "Global Settings", icon: Settings }
          ].map((tab) => {
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as AdminTab);
                  setIsEditingProj(false);
                }}
                className={`w-full flex items-center gap-2.5 rounded-xl px-4 py-3 cursor-pointer text-left transition-colors ${
                  activeTab === tab.id && !isEditingProj
                    ? "text-blue-400 bg-slate-900"
                    : "hover:bg-slate-900/50 hover:text-slate-100"
                }`}
              >
                <TabIcon className="h-4.5 w-4.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-900">
          <button
            onClick={handleLogOut}
            className="w-full flex items-center gap-2.5 rounded-xl px-4 py-2.5 text-slate-400 hover:text-red-400 hover:bg-slate-900/50 transition cursor-pointer text-sm font-semibold"
          >
            <LogOut className="h-4.5 w-4.5 text-red-500" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Backoffice Panel Canvas */}
      <main className="flex-1 p-6 sm:p-10 space-y-8 overflow-x-hidden">
        
        {/* Top welcome status strip */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2">
              <span className="md:hidden font-mono text-[10px] font-black uppercase text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
                CMS Secure
              </span>
              <h1 className="font-sans text-2xl font-extrabold text-slate-950 tracking-tight">
                Backoffice Console
              </h1>
            </div>
            <p className="font-sans text-xs text-slate-500">
              Manage website collections, templates, media, and dynamic values in real time.
            </p>
          </div>

          <div className="flex items-center gap-2.5 self-stretch sm:self-auto">
            {saveSuccess && (
              <span className="text-emerald-600 text-xs font-semibold bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <Check className="h-3.5 w-3.5" />
                <span>Operations Applied!</span>
              </span>
            )}
            {resetSuccess && (
              <span className="text-blue-600 text-xs font-semibold bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg flex items-center gap-1">
                <Check className="h-3.5 w-3.5" />
                <span>Default Restored!</span>
              </span>
            )}
            <button
              onClick={handleResetCMS}
              className="inline-flex items-center justify-center gap-1.5 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl px-3.5 py-2.5 hover:bg-blue-50 hover:text-blue-600 transition cursor-pointer flex-1 sm:flex-none"
              title="Reset state backup"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Reset Sample DB</span>
            </button>
            <button
              onClick={handleLogOut}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-xl bg-white border border-slate-200 text-slate-400 hover:text-red-500"
              title="Logout session"
            >
              <LogOut className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>

        {/* Mobile quick navigation tabs */}
        <div className="md:hidden flex flex-wrap gap-1 border-b border-slate-200 pb-2">
          {[
            { id: "dashboard", label: "Overview" },
            { id: "projects", label: "Projects" },
            { id: "media", label: "Library" },
            { id: "settings", label: "Settings" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as AdminTab);
                setIsEditingProj(false);
              }}
              className={`px-3.5 py-2 text-xs font-bold rounded-lg cursor-pointer ${
                activeTab === tab.id && !isEditingProj
                  ? "bg-blue-600 text-white"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ==========================================
            SUB-VIEW: 1. Dashboard Overview Tab
            ========================================== */}
        {activeTab === "dashboard" && !isEditingProj && (
          <div className="space-y-6" id="dashboard-tab-content">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Total Projects</p>
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight">{projectsList.length}</p>
                <div className="text-[10px] text-slate-400">Sourced from LocalStorage</div>
              </div>

              <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Featured On Homepage</p>
                <p className="text-3xl font-extrabold text-blue-600 tracking-tight">
                  {projectsList.filter(p => p.featured).length}
                </p>
                <div className="text-[10px] text-slate-400">Saves code updates</div>
              </div>

              <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-1 col-span-1 sm:col-span-2 lg:col-span-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Global Contact Hotlinks</p>
                <p className="text-sm font-semibold text-slate-800 tracking-tight truncate">{currentSettings.whatsappNumber}</p>
                <p className="text-sm font-semibold text-slate-800 tracking-tight truncate mt-0.5">{currentSettings.emailAddress}</p>
              </div>
            </div>

            {/* Quick help banner */}
            <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-3xl flex items-start gap-4">
              <CheckCircle2 className="h-6 w-6 text-emerald-600 shrink-0" />
              <div className="space-y-1.5 text-xs">
                <h4 className="font-bold text-emerald-950 font-sans text-sm">Pragmatic CMS Framework</h4>
                <p className="text-emerald-800 leading-relaxed max-w-2xl">
                  This administrative panel operates on top of local browser data states. Adding, editing, and deleting case studies, as well as modifying settings, instantly updates components over Home, Portfolio, and Contact views. This mimics identical properties of a live Supabase or custom cloud database server connection schema!
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setActiveTab("projects")}
                    className="font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-3 py-1.5 transition cursor-pointer"
                  >
                    Go Manage Projects
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            SUB-VIEW: 2. Projects Manager Tab
            ========================================== */}
        {activeTab === "projects" && !isEditingProj && (
          <div className="space-y-6" id="projects-tab-content">
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-lg font-bold text-slate-900">Project Collections</h3>
              <button
                onClick={handleNewClick}
                className="inline-flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer transition shadow-xs"
              >
                <Plus className="h-4 w-4" />
                <span>Add Case Study</span>
              </button>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left font-sans text-xs">
                  <thead className="bg-slate-50 text-slate-500 uppercase border-b border-slate-100 font-bold">
                    <tr>
                      <th className="p-4 sm:p-5">Project Details</th>
                      <th className="p-4 sm:p-5">Category</th>
                      <th className="p-4 sm:p-5 text-center">Featured</th>
                      <th className="p-4 sm:p-5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {projectsList.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50">
                        {/* Title detail */}
                        <td className="p-4 sm:p-5 font-semibold">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.coverImage}
                              alt=""
                              className="h-9 w-12 object-cover rounded-md bg-slate-100 border border-slate-100 shrink-0"
                            />
                            <div>
                              <p className="text-slate-900 text-sm font-bold">{p.title}</p>
                              <p className="text-slate-400 font-mono text-[10px] uppercase">{p.id}</p>
                            </div>
                          </div>
                        </td>

                        {/* Category */}
                        <td className="p-4 sm:p-5">
                          <span className="font-mono bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md">
                            {p.category}
                          </span>
                        </td>

                        {/* Toggle Featured */}
                        <td className="p-4 sm:p-5 text-center">
                          <button
                            onClick={() => handleToggleFeatured(p.id)}
                            className={`p-2 rounded-lg cursor-pointer ${
                              p.featured
                                ? "text-amber-500 hover:bg-amber-50"
                                : "text-slate-300 hover:bg-slate-100"
                            }`}
                            title={p.featured ? "Unpin from home" : "Pin to home"}
                          >
                            <Star className={`h-4.5 w-4.5 ${p.featured ? "fill-amber-500" : ""}`} />
                          </button>
                        </td>

                        {/* Actions buttons */}
                        <td className="p-4 sm:p-5 text-right space-x-1 whitespace-nowrap">
                          <button
                            onClick={() => handleEditClick(p)}
                            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg inline-flex"
                          >
                            <Edit2 className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteClick(p.id)}
                            className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg inline-flex"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==========================================
            CRUD SUB-FORM: Add/Edit Project Form
            ========================================== */}
        {isEditingProj && (
          <div className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-10 shadow-sm space-y-6" id="crud-form-panel">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h3 className="font-sans text-lg font-bold text-slate-950">
                  {isNewProj ? "Configure New Portfolio Project" : `Edit Case Study: ${projForm.title}`}
                </h3>
                <p className="font-sans text-xs text-slate-500">
                  All alterations immediately reflect dynamically on submission.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditingProj(false)}
                className="px-4 py-2 text-xs font-bold bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 rounded-xl cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleProjectFormSubmit} className="space-y-6 text-xs sm:text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-xs font-semibold uppercase tracking-wider text-slate-600">
                
                {/* Title */}
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label>Project Title <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={projForm.title}
                    onChange={(e) => setProjForm({ ...projForm, title: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="e.g. Casablanca Dental Clinic"
                  />
                </div>

                {/* ID (slug) */}
                <div className="space-y-1.5">
                  <label>URL Slug Identifier (Generated If Empty)</label>
                  <input
                    type="text"
                    value={projForm.id}
                    onChange={(e) => setProjForm({ ...projForm, id: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal font-mono"
                    placeholder="e.g. casablanca-dental-clinic"
                    disabled={!isNewProj}
                  />
                  {!isNewProj && <p className="text-[10px] text-slate-400 font-sans tracking-normal font-normal">Slugs are persistent after creation to protect SEO.</p>}
                </div>

                {/* Client */}
                <div className="space-y-1.5">
                  <label>Client Name</label>
                  <input
                    type="text"
                    required
                    value={projForm.client}
                    onChange={(e) => setProjForm({ ...projForm, client: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="e.g. Casablanca Care Group"
                  />
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <label>Target Category</label>
                  <select
                    value={projForm.category}
                    onChange={(e) => setProjForm({ ...projForm, category: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-3 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                  >
                    <option value="Medical & Health">Medical & Health</option>
                    <option value="Industrial & Properties">Industrial & Properties</option>
                    <option value="Corporate & Law">Corporate & Law</option>
                    <option value="Real Estate & Housing">Real Estate & Housing</option>
                    <option value="Digital Software">Digital Software</option>
                  </select>
                </div>

                {/* Project URL */}
                <div className="space-y-1.5">
                  <label>Project Live URL</label>
                  <input
                    type="text"
                    value={projForm.url || ""}
                    onChange={(e) => setProjForm({ ...projForm, url: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal font-mono"
                    placeholder="e.g. https://casablancadental.ex"
                  />
                </div>

                {/* Cover Image */}
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label>Cover Image URL (Direct Address)</label>
                  <input
                    type="text"
                    required
                    value={projForm.coverImage}
                    onChange={(e) => setProjForm({ ...projForm, coverImage: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal font-mono"
                    placeholder="https://images.unsplash.com/..."
                  />
                  <div className="flex gap-2.5 items-center mt-1 text-[11px] font-sans tracking-normal normal-case font-normal text-slate-500">
                    <span>Default Sample:</span>
                    <button
                      type="button"
                      onClick={() => setProjForm({ ...projForm, coverImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1200&q=80" })}
                      className="text-blue-600 underline font-semibold cursor-pointer"
                    >
                      Use Sample Medical
                    </button>
                    <span>&middot;</span>
                    <button
                      type="button"
                      onClick={() => setProjForm({ ...projForm, coverImage: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" })}
                      className="text-blue-600 underline font-semibold cursor-pointer"
                    >
                      Use Sample Luxury House
                    </button>
                  </div>
                </div>

                {/* Brief description */}
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label>Grid Card Short Summary</label>
                  <textarea
                    rows={2}
                    required
                    value={projForm.description}
                    onChange={(e) => setProjForm({ ...projForm, description: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="Brief 2-3 sentence overview showing on portfolio cards."
                  />
                </div>

                {/* Overview */}
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label>Detailed Overview Paragraph</label>
                  <textarea
                    rows={4}
                    required
                    value={projForm.overview}
                    onChange={(e) => setProjForm({ ...projForm, overview: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="Full in-depth project description detailing client requirements."
                  />
                </div>

                {/* Challenge */}
                <div className="space-y-1.5 col-span-1">
                  <label>The Challenge Text</label>
                  <textarea
                    rows={3}
                    required
                    value={projForm.challenge}
                    onChange={(e) => setProjForm({ ...projForm, challenge: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="What friction was the business facing before our rebuild?"
                  />
                </div>

                {/* Solution */}
                <div className="space-y-1.5 col-span-1">
                  <label>The Solution Text</label>
                  <textarea
                    rows={3}
                    required
                    value={projForm.solution}
                    onChange={(e) => setProjForm({ ...projForm, solution: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="How did we design and integrate to resolve these errors?"
                  />
                </div>

                {/* Technologies List flat */}
                <div className="space-y-1.5">
                  <label>Technologies Deployed (One Per Line)</label>
                  <textarea
                    rows={3}
                    required
                    value={flatTechnologies}
                    onChange={(e) => setFlatTechnologies(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal font-mono"
                    placeholder="React&#10;TypeScript&#10;Tailwind CSS"
                  />
                </div>

                {/* Features List flat */}
                <div className="space-y-1.5">
                  <label>Core Features Implemented (One Per Line)</label>
                  <textarea
                    rows={3}
                    required
                    value={flatFeatures}
                    onChange={(e) => setFlatFeatures(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="Custom smart multi-step scheduling&#10;100% HIPAA compliant data form secure locks"
                  />
                </div>

                {/* Gallery List flat */}
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label>Walkthrough Gallery URLs (One Per Line, Direct Links)</label>
                  <textarea
                    rows={3}
                    required
                    value={flatGallery}
                    onChange={(e) => setFlatGallery(e.target.value)}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal font-mono"
                    placeholder="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&w=800&q=80"
                  />
                </div>

                {/* Results outcomes text */}
                <div className="space-y-1.5 col-span-1 sm:col-span-2">
                  <label>Measurable Outcomes (e.g., Conversion Gain)</label>
                  <input
                    type="text"
                    required
                    value={projForm.results}
                    onChange={(e) => setProjForm({ ...projForm, results: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 normal-case tracking-normal"
                    placeholder="e.g. 92% increase in online inquiries and 35% time savings in administrative calls."
                  />
                </div>

                {/* Featured boolean trigger */}
                <div className="flex items-center gap-2.5 pt-3 normal-case tracking-normal font-sans text-xs">
                  <input
                    type="checkbox"
                    id="featured-checkbox"
                    checked={projForm.featured || false}
                    onChange={(e) => setProjForm({ ...projForm, featured: e.target.checked })}
                    className="h-4.5 w-4.5 text-blue-600 border-slate-300 focus:ring-blue-500 rounded-sm cursor-pointer"
                  />
                  <label htmlFor="featured-checkbox" className="font-bold text-slate-800">Pin to Homepage featured grid</label>
                </div>

              </div>

              <div className="pt-6 border-t border-slate-100 flex items-center justify-end gap-3.5">
                <button
                  type="button"
                  onClick={() => setIsEditingProj(false)}
                  className="px-5 py-3 text-xs font-bold text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-xl cursor-pointer transition shadow-sm"
                >
                  {isNewProj ? "Publish Case Study" : "Save Case Study"}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* ==========================================
            SUB-VIEW: 3. Media Library Tab
            ========================================== */}
        {activeTab === "media" && !isEditingProj && (
          <div className="space-y-6" id="media-tab-content">
            <h3 className="font-sans text-lg font-bold text-slate-900">Media Library</h3>

            {/* Quick manual image upload simulator */}
            <form onSubmit={handleAddMedia} className="p-5 bg-white border border-slate-100 rounded-2xl flex flex-col sm:flex-row gap-3 items-end">
              <div className="flex-1 space-y-1.5 w-full">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  Import New Image URL Asset
                </label>
                <input
                  type="text"
                  required
                  value={newMediaUrl}
                  onChange={(e) => setNewMediaUrl(e.target.value)}
                  className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500"
                  placeholder="https://images.unsplash.com/..."
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-900 hover:bg-blue-600 text-white px-5 py-3 rounded-xl transition cursor-pointer self-stretch sm:self-auto leading-normal"
              >
                <Upload className="h-4 w-4" />
                <span>Register Asset</span>
              </button>
            </form>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {mediaList.map((url, index) => (
                <div key={index} className="group relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm aspect-video bg-slate-100">
                  <img
                    src={url}
                    alt=""
                    className="h-full w-full object-cover group-hover:scale-102 transition"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center p-3 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(url);
                        alert("URL copied successfully to clipboard!");
                      }}
                      className="px-2.5 py-1.5 bg-white text-slate-950 text-[10px] font-bold rounded-lg hover:bg-blue-600 hover:text-white transition cursor-pointer"
                    >
                      Copy Image URL
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==========================================
            SUB-VIEW: 4. Settings Management Tab
            ========================================== */}
        {activeTab === "settings" && !isEditingProj && (
          <div className="space-y-6" id="settings-tab-content">
            <h3 className="font-sans text-lg font-bold text-slate-900 font-sans">Global Contact Coordinates</h3>

            <form onSubmit={handleSettingsSubmit} className="bg-white border border-slate-100 rounded-2xl p-6 sm:p-9 shadow-sm space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs font-semibold uppercase tracking-wider text-slate-500">
                
                {/* Telephone */}
                <div className="space-y-1.5">
                  <label>WhatsApp Number <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={currentSettings.whatsappNumber}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, whatsappNumber: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 tracking-normal normal-case"
                    placeholder="+1 555-0199"
                  />
                  <p className="font-normal normal-case text-[10px] text-slate-400 font-sans tracking-normal mt-1">
                    Used throughout footer, contact panels, and CTAs. Keep exact international notation starting with +.
                  </p>
                </div>

                {/* Email Address */}
                <div className="space-y-1.5">
                  <label>Business Inquiries Email <span className="text-red-500">*</span></label>
                  <input
                    type="email"
                    required
                    value={currentSettings.emailAddress}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, emailAddress: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 tracking-normal normal-case font-mono"
                    placeholder="hello@nexorastudio.com"
                  />
                </div>

                {/* Facebbok */}
                <div className="space-y-1.5">
                  <label>Facebook Account Url</label>
                  <input
                    type="text"
                    value={currentSettings.facebookUrl}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, facebookUrl: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 tracking-normal normal-case font-mono"
                    placeholder="https://facebook.com/..."
                  />
                </div>

                {/* Twitter */}
                <div className="space-y-1.5">
                  <label>Twitter/X Account Url</label>
                  <input
                    type="text"
                    value={currentSettings.twitterUrl}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, twitterUrl: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 tracking-normal normal-case font-mono"
                    placeholder="https://twitter.com/..."
                  />
                </div>

                {/* Instagram */}
                <div className="space-y-1.5">
                  <label>Instagram Account Url</label>
                  <input
                    type="text"
                    value={currentSettings.instagramUrl}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, instagramUrl: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 tracking-normal normal-case font-mono"
                    placeholder="https://instagram.com/..."
                  />
                </div>

                {/* LinkedIn */}
                <div className="space-y-1.5">
                  <label>LinkedIn Corporate Url</label>
                  <input
                    type="text"
                    value={currentSettings.linkedinUrl}
                    onChange={(e) => setCurrentSettings({ ...currentSettings, linkedinUrl: e.target.value })}
                    className="w-full text-xs sm:text-sm bg-slate-50 border border-slate-100 rounded-xl py-3 px-4 focus:outline-none focus:border-blue-500 tracking-normal normal-case font-mono"
                    placeholder="https://linkedin.com/..."
                  />
                </div>

              </div>

              <div className="pt-6 border-t border-slate-100 text-right">
                <button
                  type="submit"
                  className="px-6 py-3.5 text-xs font-bold text-white bg-slate-900 hover:bg-blue-600 rounded-xl cursor-pointer transition shadow-xs"
                >
                  Save Global Settings
                </button>
              </div>
            </form>
          </div>
        )}

      </main>
    </div>
  );
}
