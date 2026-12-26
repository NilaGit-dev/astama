import { cookies } from "next/headers";
import LoginForm from "./LoginForm";
import { redirect } from "next/navigation";
import { jwtVerify } from "jose";
import { Building2 } from "lucide-react";
import AdminPageHeader from "@/components/AdminPageHeader";

export default async function LoginPage() {
  const cookieStore = await cookies();
  let isLoggedin = false;
  const token = cookieStore.get("token")?.value ?? "";
  try {
    if (token) {
      await jwtVerify(token, new TextEncoder().encode("ini_rahasia"), {
        algorithms: ["HS256"],
      });
      isLoggedin = true;
    }
  } catch (err) {
    console.log("err", JSON.stringify(err));
  }

  if (isLoggedin) {
    redirect("/admin");
  }

  return (
  <div className="space-y-4">
      <AdminPageHeader
        title="Profil Perusahaan"
        description="Kelola Profil Perusahaan"
        icon={Building2}
      />

      <LoginForm />
    </div>
  );
}
