"use server";

import { db, messagesTable } from "@/db";

type State = {
  success: boolean;
  errors: {
    name: string;
    body: string;
    company: string;
    email: string;
    phone: string;
    role: string;
  };
};

export async function submitMessage(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const name = formData.get("name")?.toString() ?? "";
  const body = formData.get("body")?.toString() ?? "";
  const company = formData.get("company")?.toString() ?? "";
  const email = formData.get("email")?.toString() ?? "";
  const phone = formData.get("phone")?.toString() ?? "";
  const role = formData.get("role")?.toString() ?? "";

  let errorCount = 0;
  let errors = {
    name: "",
    body: "",
    company: "",
    email: "",
    phone: "",
    role: "",
  };

  if (name === "") {
    errors.name = "Nama wajib diisi";
    errorCount++;
  }

  if (body === "") {
    errors.body = "Pesan wajib diisi";
    errorCount++;
  }

  if (company === "") {
    errors.company = "Nama Perusahaan wajib diisi";
    errorCount++;
  }

  if (email === "") {
    errors.email = "Email wajib diisi";
    errorCount++;
  }

  if (phone === "") {
    errors.phone = "No. HP wajib diisi";
    errorCount++;
  }

  if (errorCount > 0) {
    return { errors, success: false };
  }

  await db.insert(messagesTable).values({
    name,
    body,
    company,
    email,
    phone,
    role,
  });

  return {
    success: true,
    errors: {
      name: "",
      body: "",
      company: "",
      email: "",
      phone: "",
      role: "",
    },
  };
}
