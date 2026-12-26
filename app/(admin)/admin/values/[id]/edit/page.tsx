import { db, valuesTable } from "@/db";
import { eq } from "drizzle-orm";
import { ValueForm } from "@/components/ValueForm";
import { submitValue } from "./action";

export default async function EditValue({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const values = await db
    .select()
    .from(valuesTable)
    .where(eq(valuesTable.id, Number(id)));
  return (
    <div>
      <h1>Edit Nilai Perusahaan</h1>
      <ValueForm
        onSubmit={submitValue}
        defaultValue={{
          id: values[0]?.id,
          title: values[0]?.title || "",
          description: values[0]?.description || "",
        }}
        successMessage="Nilai Perusahaan Terubah"
      />
    </div>
  );
}
