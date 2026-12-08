import github from "./github.json";
import selection from "./projects.json";

export const profile = github.profile;
export const linkedinUrl = "https://www.linkedin.com/in/andres-florez-111595197/";

type Repository = {
  url: string;
  description: string | null;
  language: string | null;
  homepage: string | null;
};

type Localized = Record<"es" | "en", string>;

export type ProjectDemo = {
  video: string;
  captions: Localized;
  description: Localized;
};

type SelectedProject = {
  id: string;
  title: string;
  cover: string;
  coverSize?: { width: number; height: number };
  description: Localized;
  stack: string[];
  repository?: string;
  store?: string;
  website?: string;
  demo?: ProjectDemo;
  interactiveDemoUrl?: string;
};

const curatedProjects: SelectedProject[] = selection;
const repositories: Partial<Record<string, Repository>> = github.repositories;

export const projects = curatedProjects.map(({ repository, ...project }) => {
  const repo = repository ? repositories[repository] : undefined;
  return { ...project, repo, website: project.website || repo?.homepage };
});

export function publicAsset(path: string) {
  return `${process.env.PUBLIC_URL}/${path}`;
}
