import { ServiceForm } from "@/components/ServiceForm";
import { submitService } from "./action";

export default function CreateService() {
  return (
    <div>
      <h1>Create Service</h1>
      <ServiceForm
        onSubmit={submitService}
        successMessage="Produk & Jasa Terbuat"
      />
    </div>
  );
}
