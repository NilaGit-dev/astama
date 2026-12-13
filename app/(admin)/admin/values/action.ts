"use server";

import { db, valuesTable } from "@/db";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

export async function deleteValue(formData: FormData): Promise<void> {
  const id = formData.get("id")?.toString() ?? "";
  await db.delete(valuesTable).where(eq(valuesTable.id, Number(id)));
  redirect("/admin/values");
}
