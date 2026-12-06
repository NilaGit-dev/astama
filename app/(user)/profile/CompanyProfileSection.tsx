import { db, profileTable } from "@/db";

export async function CompanyProfileSection() {
  const profile = await db.select().from(profileTable);

  return (
    <div className="flex flex-col gap-4 text-sm">
      {profile.map((profile) => (
        <div key={profile.id} className="flex flex-col gap-4">
          <div className="grid grid-cols-[110px_1fr]">
            <p>Nama</p>
            <p>: {profile.name}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>Alamat</p>
            <p>: {profile.address}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>Tanggal Berdiri</p>
            <p>: {profile.founded_at}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>No. Akta</p>
            <p>: {profile.deed_number}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>Notaris</p>
            <p>: {profile.notary_name}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>No. AHU</p>
            <p>: {profile.ahu_number}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>NPWP</p>
            <p>: {profile.npwp}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>No. PKP</p>
            <p>: {profile.pkp_number}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>Direktur Utama</p>
            <p>: {profile.director_name}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>Email</p>
            <p>: {profile.email}</p>
          </div>

          <div className="grid grid-cols-[110px_1fr]">
            <p>No. Hp/WA</p>
            <p>: {profile.phone}</p>
          </div>
        </div>
      ))}
    </div>
  );
}