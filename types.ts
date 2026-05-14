export interface Project {
  id: string;
  title: string;
  description: string;
  image?: string | null;
  thumbnail?: string | null;
  category?: string | null;
  techStack: string;
  githubUrl?: string | null;
  demoUrl?: string | null;
  createdAt?: string;
}

export interface Skill {
  id: string;
  name: string;
  percentage: number;
  icon?: string | null;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date?: string | null;
  image: string;
  description?: string | null;
}

export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
}
