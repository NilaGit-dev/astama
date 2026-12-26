import { ServiceForm } from "@/components/ServiceForm";
import { db, servicesTable } from "@/db";
import { eq } from "drizzle-orm";
import { submitService } from "./action";

export default async function EditService({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [service] = await db
    .select()
    .from(servicesTable)
    .where(eq(servicesTable.id, Number(id)));
  return (
    <div>
      <h1>Edit Service</h1>
      <ServiceForm
        onSubmit={submitService}
        defaultValue={{
          id: service.id,
          title: service.title || "",
          description: service.description || "",
          imageUrl: service.image_url || "",
          imageId: service.image_id || "",
        }}
        successMessage="Produk & Jasa Terubah"
      />
    </div>
  );
}
