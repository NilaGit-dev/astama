import { ProductCard } from "@/components/ProductCard";
import { db, servicesTable } from "@/db";

export async function ServicesSection() {
  const services = await db.select().from(servicesTable);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-5 m-5 p-10">
      {services.map((service) => (
        <ProductCard
          key={service.id}
          id={service.id}
          title={service.title}
          description={service.description}
          imageUrl={service.image_url}
        />
      ))}
    </div>
  );
}
