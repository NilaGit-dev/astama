"use server";

import { Service } from "@/data/service";
import { db, servicesTable } from "@/db";
import { deleteImageKitFile } from "@/lib/imagekit";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import * as z from "zod";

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
  const imageId = formData.get("imageId")?.toString() ?? "";
  const oldImageId = formData.get("oldImageId")?.toString() ?? "";
  const values = {
    title,
    description,
    imageUrl,
    imageId,
  };

  const result = Service.safeParse(values);

  if (result.success) {
    await db
      .update(servicesTable)
      .set({
        title,
        description,
        image_url: imageUrl,
        image_id: imageId,
      })
      .where(eq(servicesTable.id, Number(id)));

    if (oldImageId) {
      await deleteImageKitFile(oldImageId);
    }

    redirect("/admin/services");
  } else {
    const errors = z.treeifyError(result.error);
    return {
      success: false,
      errors: {
        title: errors.properties?.title?.errors[0] ?? "",
        description: errors.properties?.description?.errors[0] ?? "",
        imageUrl: errors.properties?.imageUrl?.errors[0] ?? "",
      },
    };
  }
}
