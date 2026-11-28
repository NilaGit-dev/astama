
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section
      className="relative min-h-[550px] flex items-center overflow-hidden">
      <Image
        src="/images/bg-home.avif"
        alt="Gedung dan lingkungan perusahaan"
        fill
        sizes="100vw"
        className="object-cover object-top"
        preload
      />

      <div className="absolute inset-0 bg-white/25" />

      <div className="relative z-10 w-full min-h-[550px] flex items-center">
        <div className="max-w-6xl mx-auto w-full px-6 md:px-10">
          <div className="max-w-lg">
            <p className="text-[#C49A42] font-semibold text-sm mb-4">
              PROFESIONAL . INTEGRITAS . KOLABORASI
            </p>

            <h2 className="text-xl font-bold text-black">
              Selamat Datang di
            </h2>

            <h1 className="text-3xl md:text-4xl font-bold text-black mb-4">
              PT. ASTAMA ARDHI NATHA
            </h1>

            <h3 className="font-semibold text-black">
              Perusahaan yang bergerak di bidang
            </h3>

            <p className="text-[#C49A42] font-bold mb-4">
              General Outsourcing & Service
            </p>

            <p className="text-sm text-black leading-relaxed mb-6">
              Kami berkomitmen memberikan pelayanan dan
              kualitas kerja terbaik kepada <br /> mitra kerja kami
              dengan berlandaskan profesional dan tanggung jawab.
            </p>

            <Link
              href="/profile"
              className="inline-flex items-center gap-4 bg-[#D2AA55] text-white px-6 py-3 rounded-full hover:bg-[#B88F3C] transition"
            > Tentang Kami
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
