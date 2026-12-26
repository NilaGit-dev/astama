import { db, valuesTable } from "@/db";
import { deleteValue } from "./action";
import { ValueCard } from "@/components/ValueCard";

export default async function ValuesList() {
  const values = await db.select().from(valuesTable);

  if (values.length < 0) {
    return (
      <p className="text-center text-muted-foreground py-10">
        Belum ada nilai-nilai perusahaan.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {values.map((value) => (
        <ValueCard
          key={value.id}
          id={value.id}
          title={value.title}
          description={value.description}
          showAction
          editUrl={`/admin/values/${value.id}/edit`}
          deleteAction={deleteValue}
        />
      ))}
    </div>
  );
}
