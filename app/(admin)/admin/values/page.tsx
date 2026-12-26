import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminPageHeader from "@/components/AdminPageHeader";
import { Gem, Loader2 } from "lucide-react";
import { Suspense } from "react";
import ValuesList from "./ValuesList";

export default async function Values() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Nilai-Nilai Perusahaan"
        description="Kelola nilai-nilai perusahaan."
        icon={Gem}
        action={{
          label: "Tambah",
          href: "/admin/values/create",
        }}
      />

      <Suspense
        fallback={
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-[#D2B15B]" />
          </div>
        }
      >
        <ValuesList/>
      </Suspense>
    </div>
  );
}
