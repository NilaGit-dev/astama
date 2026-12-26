import AdminPageHeader from "@/components/AdminPageHeader";
import { BriefcaseBusiness, Loader2 } from "lucide-react";
import { Suspense } from "react";
import ServicesList from "./ServicesList";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";

export default async function Services() {
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;

  if (!token) {
    redirect("/admin/login");
  }

  return (
    <div className="space-y-4">
      <AdminPageHeader
        title="Produk dan Jasa"
        description="Kelola produk dan jasa yang ditawarkan oleh perusahaan."
        icon={BriefcaseBusiness}
        action={{
          label: "Tambah",
          href: "/admin/services/create",
        }}
      />

      <Suspense
        fallback={
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-[#D2B15B]" />
          </div>
        }
      >
        <ServicesList />
      </Suspense>
    </div>
  );
}
