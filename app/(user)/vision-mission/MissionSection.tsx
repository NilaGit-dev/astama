import { db, missionTable } from "@/db";

export async function MissionSection() {
  const mission = await db.select().from(missionTable);

  return (
    <ol className="list-decimal space-y-4 pl-6 text-start leading-relaxed text-gray-700">
      {mission.map((mission) => (
        <li key={mission.id}>
          {mission.content}
        </li>
      ))}
    </ol>
  );
}
