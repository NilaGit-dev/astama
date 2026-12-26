
"use server";

import { db, profileTable } from "@/db";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

type State = {
  success: boolean;
  message: string;
  errors: {
    about: string;
    name: string;
  };
};

export async function updateProfile(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const id = Number(formData.get("id"));

  const about = formData.get("about")?.toString() ?? "";
  const name = formData.get("name")?.toString() ?? "";
  const address = formData.get("address")?.toString() ?? "";
  const founded_at = formData.get("founded_at")?.toString() ?? "";
  const deed_number = formData.get("deed_number")?.toString() ?? "";
  const notary_name = formData.get("notary_name")?.toString() ?? "";
  const ahu_number = formData.get("ahu_number")?.toString() ?? "";
  const npwp = formData.get("npwp")?.toString() ?? "";
  const pkp_number = formData.get("pkp_number")?.toString() ?? "";
  const director_name = formData.get("director_name")?.toString() ?? "";
  const email = formData.get("email")?.toString() ?? "";
  const phone = formData.get("phone")?.toString() ?? "";
  const organization_chart_image_url =
    formData.get("organization_chart_image_url")?.toString() ?? "";

  const errors = {
    about: "",
    name: "",
  };

  if (!Number.isInteger(id) || id <= 0) {
    return {
      success: false,
      message: "ID profil tidak valid.",
      errors,
    };
  }

  if (!about.trim()) {
    errors.about = "Tentang perusahaan wajib diisi.";
  }

  if (!name.trim()) {
    errors.name = "Nama perusahaan wajib diisi.";
  }

  if (errors.about || errors.name) {
    return {
      success: false,
      message: "",
      errors,
    };
  }

  await db
    .update(profileTable)
    .set({
      about,
      name,
      address,
      founded_at,
      deed_number,
      notary_name,
      ahu_number,
      npwp,
      pkp_number,
      director_name,
      email,
      phone,
      organization_chart_image_url,
    })
    .where(eq(profileTable.id, id));

  revalidatePath("/admin/profile");

  return {
    success: true,
    message: "Profil perusahaan berhasil diperbarui!",
    errors,
  };
}
