import PageHeader from "@/components/PageHeader";
import { Suspense } from "react";
import { ValuesSection } from "./ValuesSection";
import { Spinner } from "@/components/ui/spinner";
import { VisionSection } from "./VisionSection";
import { MissionSection } from "./MissionSection";

export default async function VisionMission() {
  return (
    <section className="bg-white">
      <PageHeader
        title="Visi, Misi dan Nilai-Nilai"
        subtitle="Landasan utama dalam setiap langkah kami untuk mewujudkan pelayanan terbaik dan memberikan nilai positif bagi semua pihak."
        image="/images/Page Header.avif"
      />

      <div className="max-w-6xl mx-auto p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="border border-gray-300 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-5">VISI</h2>
            <Suspense fallback={<Spinner />}>
            <VisionSection />
            </Suspense>
            </div>

          <div className="border border-gray-300 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-5">MISI</h2>
            <Suspense fallback={<Spinner />}>
            <MissionSection/>
            </Suspense>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 mb-6">
          <h2 className="text-xl font-bold mb-6">NILAI-NILAI PERUSAHAAN</h2>
          <Suspense fallback={<Spinner />}>
            <ValuesSection />
          </Suspense>
        </div>
    </section>
  );
}
