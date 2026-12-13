import { Button } from "@/components/ui/button";
import { db, valuesTable } from "@/db";
import Link from "next/link";
import { deleteValue } from "./action";

export default async function Values() {
  const values = await db.select().from(valuesTable);
  return (
    <div>
      <Link href="/admin/values/create">
        <Button>Tambah Values</Button>
      </Link>

      <h1>Ini halaman values</h1>
      {values.map((value) => (
        <div key={value.id}>
          <h2>{value.title}</h2>
          <p>{value.description}</p>
          <div className="flex gap-2">
            <a href={`/admin/values/${value.id}/edit`}>Edit</a>

            <form action={deleteValue}>
              <input type="hidden" name="id" value={value.id} />
              <button type="submit">Delete</button>
            </form>
          </div>
        </div>
      ))}
    </div>
  );
}
