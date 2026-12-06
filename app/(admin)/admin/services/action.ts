"use server";

import { db, servicesTable } from "@/db";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function deleteService(formData: FormData): Promise<void> {
  const id = formData.get("id")?.toString() ?? "";
  await db.delete(servicesTable).where(eq(servicesTable.id, Number(id)));
  redirect("/admin/services");
}
