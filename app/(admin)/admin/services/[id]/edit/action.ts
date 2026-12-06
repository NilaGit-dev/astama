"use server";

import { db, messagesTable, servicesTable } from "@/db";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

type State = {
  success: boolean;
  errors: {
    title: string;
    description: string;
    imageUrl: string;
  };
};

export async function submitService(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const id = formData.get("id")?.toString() ?? "";
  const title = formData.get("title")?.toString() ?? "";
  const description = formData.get("description")?.toString() ?? "";
  const imageUrl = formData.get("imageUrl")?.toString() ?? "";

  let errorCount = 0;
  let errors = {
    title: "",
    description: "",
    imageUrl: "",
  };

  if (title === "") {
    errors.title = "Judul wajib diisi";
    errorCount++;
  }

  if (description === "") {
    errors.description = "Deskripsi wajib diisi";
    errorCount++;
  }

  if (imageUrl === "") {
    errors.imageUrl = "Gambar wajib diisi";
    errorCount++;
  }

  if (errorCount > 0) {
    return { errors, success: false };
  }

  await db
    .update(servicesTable)
    .set({
      title,
      description,
      image_url: imageUrl,
    })
    .where(eq(servicesTable.id, Number(id)));

  redirect("/admin/services");
}
