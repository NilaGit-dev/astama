import { db, servicesTable } from "@/db";
import { deleteService } from "./action";
import { ProductCard } from "@/components/ProductCard";

export default async function ServicesList() {
  const services = await db.select().from(servicesTable);

  if (services.length < 0) {
    return (
      <p className="text-center text-muted-foreground py-10">
        Belum ada produk dan jasa.
      </p>
    );
  }
  
  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {services.map((service) => (
        <ProductCard
          key={service.id}
          id={service.id}
          title={service.title}
          description={service.description}
          imageUrl={service.image_url}
          showAction
          editUrl={`/admin/services/${service.id}/edit`}
          deleteAction={deleteService}
        />
      ))}
    </div>
  );
}
