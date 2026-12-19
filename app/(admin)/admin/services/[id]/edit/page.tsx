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
  const services = await db
    .select()
    .from(servicesTable)
    .where(eq(servicesTable.id, Number(id)));
  return (
    <div>
      <h1>Edit Service</h1>
      <ServiceForm
        onSubmit={submitService}
        defaultValue={{
          id: services[0]?.id,
          title: services[0]?.title || "",
          description: services[0]?.description || "",
          imageUrl: services[0]?.image_url || "",
        }}
        successMessage="Produk & Jasa Terubah"
      />
    </div>
  );
}
