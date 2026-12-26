import { ValueForm } from "@/components/ValueForm";
import { submitValue } from "./action";

export default function CreateValue() {
  return (
    <div>
      <h1>Create Value</h1>
      <ValueForm
      onSubmit={submitValue}
      successMessage="Nilai perusahaan berhasil ditambahkan."
      />
    </div>
  );
}
