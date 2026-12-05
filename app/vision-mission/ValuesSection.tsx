import { db, valuesTable } from "@/db";

export async function ValuesSection() {
  const values = await db.select().from(valuesTable);
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {values.map((value) => (
        <div
          key={value.id}
          className="border border-gray-300 rounded-xl p-6 shadow-sm"
        >
          <h3 className="font-bold text-center mb-4">{value.title}</h3>
          <p className="text-base text-gray-700 text-center leading-relaxed">
            {value.description}
          </p>
        </div>
      ))}
    </div>
  );
}
