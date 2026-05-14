"use server";

import { certificates } from "@/lib/data";
import { revalidatePath } from "next/cache";
import { Certificate } from "@/types";

export async function createCertificate(data: any) {
  try {
    const newCert = {
      ...data,
      id: Date.now().toString(),
    };
    certificates.push(newCert);
    revalidatePath("/admin/certificates");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to create certificate" };
  }
}

export async function updateCertificate(id: string, data: any) {
  try {
    const index = certificates.findIndex((c) => c.id === id);
    if (index !== -1) {
      certificates[index] = { ...certificates[index], ...data };
    }
    revalidatePath("/admin/certificates");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to update certificate" };
  }
}

export async function deleteCertificate(id: string) {
  try {
    const index = certificates.findIndex((c) => c.id === id);
    if (index !== -1) {
      certificates.splice(index, 1);
    }
    revalidatePath("/admin/certificates");
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    return { error: "Failed to delete certificate" };
  }
}
