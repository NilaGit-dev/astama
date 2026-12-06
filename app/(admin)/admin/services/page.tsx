import { Button } from "@/components/ui/button";
import { db, servicesTable } from "@/db";
import Link from "next/link";

export default async function Services() {
  const services = await db.select().from(servicesTable);
  return (
    <div>
      <Link href="/admin/services/create">
        <Button>Tambah Services</Button>
      </Link>

      <h1>Ini halaman services</h1>
      {services.map((service) => (
        <div key={service.id}>
          <h2>{service.title}</h2>
          <a href={`/admin/services/${service.id}/edit`}>Edit</a>
        </div>
      ))}
    </div>
  );
}
