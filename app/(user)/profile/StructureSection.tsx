import { db, profileTable } from "@/db";
import Image from "next/image";

export async function StructureSection() {
  const profile = await db.select().from(profileTable);

  return (
    <div className="max-w-5xl mx-auto">
      {profile.map((structure) => (
        <Image
          key={structure.id}
          src={structure.organization_chart_image_url}
          alt="Struktur Organisasi PT. Astama Ardhi Natha"
          width={1536}
          height={1024}
          className="w-full h-auto object-contain"
        />
      ))}
    </div>
  );
}