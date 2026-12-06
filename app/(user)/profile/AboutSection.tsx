import { db, profileTable } from "@/db";

export async function AboutSection() {
  const profile = await db.select().from(profileTable);

  return (
    <div className="text-base leading-relaxed text-gray-800 whitespace-pre-line">
      {profile.map((about) => (
        <p key={about.id}>{about.about}</p>
      ))}
    </div>
  );
}