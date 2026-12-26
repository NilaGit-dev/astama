import AdminPageHeader from "@/components/AdminPageHeader";
import { BriefcaseBusiness, Loader2 } from "lucide-react";
import { Suspense } from "react";
import ServicesList from "./ServicesList";

export default async function Services() {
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
