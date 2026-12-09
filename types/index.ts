export type OptionalLink = string | null;

export interface Profile {
  name: string;
  firstName: string;
  brand: string;
  title: string;
  location: string;
  workRights: string;
  availability: string;
  summary: string;
  summaryDetails: string[];
  heroTechStack: string[];
  email: OptionalLink;
  linkedIn: OptionalLink;
  github: OptionalLink;
  resumePath: OptionalLink;
  siteUrl: OptionalLink;
}

export interface Project {
  name: string;
  description: string;
  descriptionDetails?: string[];
  image: string;
  imageAlt: string;
  stack: string[];
  status: string;
  featured: boolean;
  features: string[];
  liveUrl: string;
  githubUrl?: string;
  detailsUrl?: string;
}

export interface Experience {
  company: string;
  logo?: string;
  role: string;
  period: string;
  project?: string;
  description: string;
  responsibilities: string[];
  achievements: string[];
  technologies: string[];
  companyUrl?: string;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  institution: string;
  logo: string;
  logoAlt: string;
  qualification: string;
  period: string;
  location: string;
  academicProject?: string;
  academicProjectUrl?: string;
}
