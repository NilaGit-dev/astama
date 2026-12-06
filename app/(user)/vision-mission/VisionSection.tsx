import { db, profileTable, visionTable } from "@/db";

export async function VisionSection() {
  const vision = await db.select().from(visionTable);

  return (
    <div className="grid grid-cols-1 gap-6">
      {vision.map((vision) => (
        <div key={vision.id} className="rounded-xl p-6">
          <h3 className="text-start leading-relaxed text-gray-700">
            {vision.content}
          </h3>
        </div>
      ))}
    </div>
  );
}