"use server";

import { AuthLogin } from "@/data/auth";
import { db, usersTable } from "@/db";
import { and, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import * as z from "zod";
import { cookies } from "next/headers";

type State = {
  success: boolean;
  errors: {
    username: string;
    password: string;
  };
};

export async function submitLogin(
  prevState: State,
  formData: FormData,
): Promise<State> {
  const username = formData.get("username")?.toString() ?? "";
  const password = formData.get("password")?.toString() ?? "";
  const values = {
    username,
    password,
  };

  const result = AuthLogin.safeParse(values);

  if (result.success) {
    const users = await db
      .select()
      .from(usersTable)
      .where(
        and(
          eq(usersTable.username, values.username),
          eq(usersTable.password, values.password),
        ),
      );

    if (users.length > 0) {
      const cookieStore = await cookies();
      cookieStore.set("token", users[0].id.toString(), {
        httpOnly: true,
      });

      redirect("/admin");
    } else {
      return {
        success: false,
        errors: {
          username: "",
          password: "",
        },
      };
    }
  } else {
    const errors = z.treeifyError(result.error);
    return {
      success: false,
      errors: {
        username: errors.properties?.username?.errors[0] ?? "",
        password: errors.properties?.password?.errors[0] ?? "",
      },
    };
  }
}
