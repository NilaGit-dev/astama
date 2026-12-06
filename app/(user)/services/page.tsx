import PageHeader from "@/components/PageHeader";
import { ServicesSection } from "./ServicesSection";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";

export default function Products() {
  return (
    <div className="w-full item-stretch gap-4">
      <PageHeader
        title="Produk dan Jasa"
        subtitle="Kami menyediakan berbagai layanan profesional dan solusi pengadaan untuk memenuhi kebutuhan operasional bisnis Anda."
        image="/images/Page Header.avif"
      />
      <Suspense fallback= {<Spinner/>}>
        <ServicesSection />
      </Suspense>
    </div>
  );
}
