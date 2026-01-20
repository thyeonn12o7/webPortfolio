// Profile types
export interface Profile {
  name: string;
  introduction: string;
  contactEmail: string;
  githubLink?: string;
  blogLink?: string;
  avatar?: string;
}

// Project types
export interface Project {
  id: string;
  title: string;
  subtitle: string;
  dateRange: string;
  coverImage?: string;
  demoUrl?: string;
  repoUrl?: string;
  techTags: string[];
  description: string;
  content?: string;
  sortOrder: number;
  isFixed: boolean;
}

// Experience/Career types
export interface Experience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate?: string; // undefined if current position
  description: string;
  type: "Work" | "Freelance" | "Education" | "Side Project";
}

// Tech Stack types
export interface TechStack {
  id: string;
  name: string;
  proficiency: "Expert" | "Advanced" | "Intermediate" | "Basic";
  icon?: string;
  category: "Frontend" | "Backend" | "DevOps" | "Tool";
}

// Zone types for interactive map
export type ZoneType = "none" | "desk" | "showroom" | "relax";

// Modal types
export type ModalType = "desk" | "showroom" | "relax" | null;

// Character position
export interface Position {
  x: number;
  y: number;
}

// Zone bounds
export interface ZoneBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}
