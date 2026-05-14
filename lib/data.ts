// Dummy initial data

export let projects = [
  {
    id: "1",
    title: "E-Commerce App",
    description: "Aplikasi e-commerce modern dengan Next.js dan Tailwind CSS.",
    image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    thumbnail: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80",
    category: "Web Development",
    techStack: "Next.js, Tailwind CSS, TypeScript",
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Task Management System",
    description: "Sistem manajemen tugas untuk produktivitas tim.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
    category: "Web App",
    techStack: "React, Node.js, MongoDB",
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    createdAt: new Date().toISOString(),
  }
];

export let skills = [
  { id: "1", name: "Next.js", percentage: 90, icon: "Code" },
  { id: "2", name: "React", percentage: 85, icon: "Code" },
  { id: "3", name: "Tailwind CSS", percentage: 95, icon: "Code" },
  { id: "4", name: "TypeScript", percentage: 80, icon: "Code" },
];

export let certificates = [
  {
    id: "1",
    title: "Fullstack Web Developer",
    issuer: "Dicoding",
    date: "2023-01-01",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80",
    description: "Sertifikasi kelulusan program fullstack web developer."
  }
];

import { Contact } from "@/types";
export let contacts: Contact[] = [];
