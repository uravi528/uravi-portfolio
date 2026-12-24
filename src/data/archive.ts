
import publishedProjects from './published-projects.json';

export type ProjectSection = {
  title: string;
  text: string;
  points?: string[];
};

export type ProjectEntry = {
  id: string;
  title: string;
  subtitle: string;
  kind: string;
  date: string;
  status: string;
  summary: string;
  detail: string;
  tools: string;
  role: string;
  environment: string;
  featured: boolean;
  sections: ProjectSection[];
  technical: {
    name: string;
    description: string;
  }[];
  accessibility: string;
  confidentiality: string;
  reflection: string[];
  lessons: string[];
  limitations: string[];
  next: string[];
  external?: string;
  feedback?: string;
};

export const archive: ProjectEntry[] = publishedProjects;

export const featuredProjects = archive.filter(
  project => project.featured
);

export function getProject(id: string) {
  return archive.find(project => project.id === id);
}
