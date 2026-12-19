import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export default async function Home() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) {
    redirect("/admin/login");
  }

  try {
    await jwtVerify(token, new TextEncoder().encode("ini_rahasia"), {
      algorithms: ["HS256"],
    });
  } catch (err) {
    redirect("/admin/login");
  }

  return <h1>Selamat datang admin</h1>;
}
