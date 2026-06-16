import { Project, AdminSettings } from "../types";
import { INITIAL_PROJECTS, DEFAULT_SETTINGS } from "../data";

const PROJECTS_KEY = "nexora_projects";
const SETTINGS_KEY = "nexora_settings";

export function getProjects(): Project[] {
  const data = localStorage.getItem(PROJECTS_KEY);
  if (!data) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(INITIAL_PROJECTS));
    return INITIAL_PROJECTS;
  }
  try {
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to parse projects from localStorage:", error);
    return INITIAL_PROJECTS;
  }
}

export function saveProjects(projects: Project[]): void {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
}

export function getProjectById(id: string): Project | undefined {
  const projects = getProjects();
  return projects.find((p) => p.id === id);
}

export function addProject(project: Project): void {
  const projects = getProjects();
  // Ensure unique ID
  if (projects.some(p => p.id === project.id)) {
    project.id = `${project.id}-${Date.now()}`;
  }
  projects.push(project);
  saveProjects(projects);
}

export function updateProject(project: Project): void {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.id === project.id);
  if (index !== -1) {
    projects[index] = project;
    saveProjects(projects);
  }
}

export function deleteProject(id: string): void {
  const projects = getProjects();
  const filtered = projects.filter((p) => p.id !== id);
  saveProjects(filtered);
}

export function getSettings(): AdminSettings {
  const data = localStorage.getItem(SETTINGS_KEY);
  if (!data) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
    return DEFAULT_SETTINGS;
  }
  try {
    return JSON.parse(data);
  } catch (error) {
    console.error("Failed to parse settings from localStorage:", error);
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: AdminSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}

export function resetCMS(): void {
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(INITIAL_PROJECTS));
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(DEFAULT_SETTINGS));
}
