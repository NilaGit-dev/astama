import PageHeader from "@/components/PageHeader";

export default function VisionMission() {
  return (
    <section className="bg-white">
      <PageHeader
      title="Visi, Misi dan Nilai-Nilai"
      subtitle="Landasan utama dalam setiap langkah kami untuk mewujudkan pelayanan terbaik dan memberikan nilai positif bagi semua pihak."/>

      <div className="max-w-6xl mx-auto p-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">

          <div className="border border-gray-300 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-5">
              VISI
            </h2>
            <p className="text-sm leading-relaxed text-gray-700">
              Menjadi perusahaan dengan pelayanan dan
              kualitas kerja terbaik dengan berlandaskan
              profesional, tanggung jawab, dan integritas
              multidisiplin.
            </p>
          </div>

          <div className="border border-gray-300 rounded-xl p-6 shadow-sm">

            <h2 className="text-xl font-bold mb-5">
              MISI
            </h2>
            <ol className="list-decimal pl-5 text-sm text-gray-700 space-y-3">
              <li>
                Menjadi perusahaan General Service terpercaya
                dengan integritas tinggi dan inovasi serta
                mengutamakan pelayanan dan kepuasan pelanggan.
              </li>
              <li>
                Mewujudkan Zero Accident pada setiap
                aktivitas pekerjaan.
              </li>
              <li>
                Memberikan nilai lebih kepada pelanggan,
                masyarakat, bangsa dan negara.
              </li>
              <li>
                Meningkatkan kompetensi dan kesejahteraan
                seluruh karyawan.
              </li>
            </ol>
          </div>
        </div>

        <div>
          <h2 className="text-xl font-bold mb-6">
            NILAI-NILAI PERUSAHAAN
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="border border-gray-300 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-center mb-4">
                FOKUS
              </h3>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Berorientasi pada pemenuhan dan pencapaian
                target yang telah ditetapkan sebagai ukuran
                keberhasilan suatu pekerjaan untuk mendapatkan
                hasil yang terbaik.
              </p>
            </div>

            <div className="border border-gray-300 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-center mb-4">
                PROFESIONAL
              </h3>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Bekerja cerdas berdasarkan kompetensi
                di bidang yang dikuasai dan melaksanakannya
                dengan tanggung jawab serta mampu
                menempatkan diri dalam kebutuhan klien.
              </p>
            </div>

            <div className="border border-gray-300 rounded-xl p-6 shadow-sm">
              <h3 className="font-bold text-center mb-4">
                INTEGRITAS
              </h3>
              <p className="text-sm text-gray-700 text-center leading-relaxed">
                Jujur dan mampu menunjukkan kepatuhan
                terhadap prinsip dan nilai etika yang
                konsisten dan tanpa kompromi.
              </p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
}
