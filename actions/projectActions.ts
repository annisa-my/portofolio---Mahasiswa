"use server";

import { projects } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function getProjects() {
  return projects;
}

export async function createProject(data: any) {
  try {
    const newProject = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    projects.push(newProject);
    revalidatePath("/admin/projects");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to create project" };
  }
}

export async function updateProject(id: string, data: any) {
  try {
    const index = projects.findIndex((p) => p.id === id);
    if (index !== -1) {
      projects[index] = { ...projects[index], ...data };
    }
    revalidatePath("/admin/projects");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to update project" };
  }
}

export async function deleteProject(id: string) {
  try {
    const index = projects.findIndex((p) => p.id === id);
    if (index !== -1) {
      projects.splice(index, 1);
    }
    revalidatePath("/admin/projects");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to delete project" };
  }
}
