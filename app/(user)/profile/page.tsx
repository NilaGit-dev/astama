import PageHeader from "@/components/PageHeader";
import { Spinner } from "@/components/ui/spinner";
import Image from "next/image";
import { Suspense } from "react";
import { AboutSection } from "./AboutSection";
import { CompanyProfileSection } from "./CompanyProfileSection";
import { StructureSection } from "./StructureSection";

export default function profile() {
  return (
    <section className="bg-white">
      <PageHeader
        title="Profil Perusahaan"
        subtitle="Mengenal lebih dekat tentang perusahaan, identitas, dan komitmen kami sebagai mitra kerja yang profesional dan terpercaya."
        image="/images/Page Header.avif"
      />

      <div className="max-w-6xl mx-auto p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <h1 className="text-2xl font-bold mb-5">
              Tentang Kami
            </h1>

            <Suspense fallback={<Spinner />}>
              <AboutSection />
            </Suspense>
          </div>

          <div className="bg-[#A9C1D9] rounded-xl p-6">
            <h2 className="font-bold text-lg mb-5">
              PROFIL PERUSAHAAN
            </h2>
            <Suspense fallback={<Spinner />}>
              <CompanyProfileSection />
            </Suspense>
          </div>
        </div>

        <div className="border border-gray-300 rounded-xl p-6 mt-8">
          <Suspense fallback={<Spinner />}>
            <StructureSection />
          </Suspense>
        </div>
      </div>
    </section>
  );
}
