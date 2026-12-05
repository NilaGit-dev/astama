import PageHeader from "@/components/PageHeader";
import Image from "next/image";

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

            <p className="text-base leading-relaxed mb-4 text-gray-800">
              PT. Astama Ardhi Natha Sebegai perusahaan yang bergerak di bidang general outsourcing & service.
              PT. Astama Ardhi Natha berkomitmen memberikan pelayanan dan kualitas kerja terbaik kepada mitra
              kerja kami dengan berlandaskan professional dan tanggung jawab.
            </p>

            <p className="text-base leading-relaxed mb-4 text-gray-800">
              PT. Astama Ardhi Natha didirikan pada 11 Desember 2024 oleh orang orang yang telah berpengalaman
              dalam dunia kerja. Dalam bekerjasama kami menitikberatkan pada konsep koordinasi dan integritas
              multi disiplin, dengan melibatkan para tenaga ahli yang profesional dalam bidangnya.
              Komitmen kami adalah terus meningkatkan kemampuan dan kualitas kerja sebagai perusahaan yang profesional.
            </p>

            <p className="text-base leading-relaxed text-gray-800">
              PT. Astama Ardhi Natha saat ini memiliki cukup tenaga penunjang di luar tenaga ahli. Kami menyadari
              sebagai perusahaan baru, masih perlu belajar banyak. Dengan dukungan tenaga professional muda
              dengan pengalaman yang dimiliki, kami berkeyakinan akan dapat memberikan hasil yang maksimal pada
              setiap bidang pekerjaan yang kami laksanakan.
            </p>
          </div>

          <div className="bg-[#A9C1D9] rounded-xl p-6">
            <h2 className="font-bold text-lg mb-5">
              PROFIL PERUSAHAAN
            </h2>

            <div className="flex flex-col gap-4 text-sm">
              <div className="grid grid-cols-[110px_1fr]">
                <p>Nama</p>
                <p>: PT. Astama Ardhi Natha</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>Alamat</p>
                <p>: Dusun Krajan RT/RW 005/003,
                  Desa Binor, Paiton, Probolinggo</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>Tanggal Berdiri</p>
                <p>: 11 Desember 2024</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>No. Akta</p>
                <p>: 15</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>Notaris</p>
                <p>: NURUL ANISIA, S.H., M.Kn</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>No Ahu</p>
                <p>: AHU-0098805.AH.01.01.TAHUN 2024</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>NPWP</p>
                <p>: 285309175625000</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>No. PKP</p>
                <p>: S-00062/SPPКР-СТ/КРP.1206/2025</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>Direktur Utama</p>
                <p>: Mohammad Rofi Hardianto</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>Email</p>
                <p>: astamaardhinatha@gmail.com</p>
              </div>

              <div className="grid grid-cols-[110px_1fr]">
                <p>No. Hp/WA</p>
                <p>: 0812-4984-9994</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border border-gray-300 rounded-xl p-6 mt-8">
          <div className="max-w-5xl mx-auto">
            <Image
            src="/images/Struktur Organisasii.avif"
            alt="Struktur Organisasi PT. Astama Ardhi Natha"
            width={1536}
            height={1024}
            className="w-full h-auto object-contain"/>
            </div>
          </div>
      </div>
    </section>
  );
}
