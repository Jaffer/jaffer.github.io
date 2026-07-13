export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  location: string;
  bulletPoints: string[];
  techStack?: string[];
  featured?: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  description: string;
  longDescription?: string;
  roleType: string;
  liveUrl?: string;
  githubUrl?: string;
  techStack: string[];
  imageUrl: string;
  isFeatured?: boolean;
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Profile {
  name: string;
  titles: string[];
  tagline: string;
  summary: string;
  email: string;
  phone?: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
  featuredProjectUrl: string;
}
