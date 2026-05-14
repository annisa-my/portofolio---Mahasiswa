"use server";

import { skills } from "@/lib/data";
import { revalidatePath } from "next/cache";

export async function createSkill(data: { name: string; percentage: number; icon: string }) {
  try {
    const newSkill = {
      ...data,
      id: Date.now().toString(),
    };
    skills.push(newSkill);
    revalidatePath("/admin/skills");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to create skill" };
  }
}

export async function updateSkill(id: string, data: { name: string; percentage: number; icon: string }) {
  try {
    const index = skills.findIndex((s) => s.id === id);
    if (index !== -1) {
      skills[index] = { ...skills[index], ...data };
    }
    revalidatePath("/admin/skills");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to update skill" };
  }
}

export async function deleteSkill(id: string) {
  try {
    const index = skills.findIndex((s) => s.id === id);
    if (index !== -1) {
      skills.splice(index, 1);
    }
    revalidatePath("/admin/skills");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to delete skill" };
  }
}
