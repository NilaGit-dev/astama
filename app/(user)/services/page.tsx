import PageHeader from "@/components/PageHeader";
import { ProductCard } from "@/components/ProductCard";
import { ServicesSection } from "./ServicesSection";

export default function Products() {
  return (
    <div className="w-full item-stretch gap-4">
      <PageHeader
        title="Produk dan Jasa"
        subtitle="Kami menyediakan berbagai layanan profesional dan solusi pengadaan untuk memenuhi kebutuhan operasional bisnis Anda."
        image="/images/Page Header.avif"
      />
      
      <ServicesSection />
    </div>
  );
}
