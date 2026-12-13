"use server";

import { db, servicesTable, valuesTable } from "@/db";

type State = {
  success: boolean;
  errors: {
    title: string;
    description: string;
  };
};

export async function submitValue(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const title = formData.get("title")?.toString() ?? "";
  const description = formData.get("description")?.toString() ?? "";

  let errorCount = 0;
  let errors = {
    title: "",
    description: "",
  };

  if (title === "") {
    errors.title = "Judul wajib diisi";
    errorCount++;
  }

  if (description === "") {
    errors.description = "Deskripsi wajib diisi";
    errorCount++;
  }


  if (errorCount > 0) {
    return { errors, success: false };
  }

  await db.insert(valuesTable).values({
    title,
    description,
  });

  return {
    success: true,
    errors: {
      title: "",
      description: "",
    },
  };
}
