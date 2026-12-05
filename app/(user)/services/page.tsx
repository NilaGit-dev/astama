import PageHeader from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";

export default function Products() {
  return (
    <div className="w-full item-stretch gap-4">
      <PageHeader
        title="Produk dan Jasa"
        subtitle="Kami menyediakan berbagai layanan profesional dan solusi pengadaan untuk memenuhi kebutuhan operasional bisnis Anda."
        image="/images/Page Header.avif"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 items-stretch gap-5 m-5 p-10">
        <ProductCard
          title="General Outsourcing & Labour Service"
          description="Penyediaan tenaga kerja profesional sesuai kebutuhan operasional perusahaan."
          imageUrl="https://plus.unsplash.com/premium_photo-1770426253058-d29f4729deab?q=80&w=1214&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        />

        <ProductCard
          title="Pengadaan Barang & Jasa"
          description="Penyediaan barang dan jasa yang berkualitas untuk mendukung kebutuhan bisnis."
          imageUrl="https://plus.unsplash.com/premium_photo-1682129654490-433a048f73cf?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        />

        <ProductCard
          title="Transportation Service"
          description="Layanan transportasi untuk mendukung mobilitas dan kebutuhan operasional perusahaan."
          imageUrl="https://plus.unsplash.com/premium_photo-1661963219843-f1a50a6cfcd3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        />

        <ProductCard
          title="General Kontraktor"
          description="Layanan konstruksi dan pembangunan dengan mengutamakan kualitas serta keselamatan kerja."
          imageUrl="https://plus.unsplash.com/premium_photo-1681989486976-9ec9d2eac57a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
        />
      </div>
    </div>
  );
}
