"use server";

import { db, servicesTable } from "@/db";
import { deleteImageKitFile } from "@/lib/imagekit";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function deleteService(formData: FormData): Promise<void> {
  const id = formData.get("id")?.toString() ?? "";
  const [service] = await db
    .select()
    .from(servicesTable)
    .where(eq(servicesTable.id, Number(id)));
  await db.delete(servicesTable).where(eq(servicesTable.id, Number(id)));

  if (service.image_id) {
    await deleteImageKitFile(service.image_id);
  }

  redirect("/admin/services");
}
