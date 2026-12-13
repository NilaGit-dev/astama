"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { ArrowRight } from "lucide-react";
import { useActionState } from "react";
import { submitValue } from "./action";

export const initialState = {
  success: false,
  errors: {
    title: "",
    description: "",
  },
};

export function ValueCreateForm() {
  const [state, formAction, pending] = useActionState(
    submitValue,
    initialState,
  );
  return (
    <form className="space-y-3" action={formAction}>
      {state.success && (
        <p className="text-green-500">Nilai-nilai Perusahaan terbuat!</p>
      )}
      <div className="flex gap-3">
        <div className="flex-1 space-y-1">
          <Label htmlFor="title" className="text-xs">
            Nilai - Nilai Perusahaan
          </Label>
          <Input
            id="title"
            name="title"
            placeholder="Masukkan Nilai-nilai Perusahaan"
            className="h-8 bg-white text-xxs"
          />
          <p className="text-red-500">{state.errors?.title}</p>
        </div>

        <div className="flex-1 space-y-1">
          <Label htmlFor="description" className="text-xs">
            Deskripsi
          </Label>
          <Input
            id="description"
            name="description"
            placeholder="Masukkan deskripsi"
            className="h-8 bg-white text-xxs"
          />
          <p className="text-red-500">{state.errors?.description}</p>
        </div>
      </div>


      <button
        type="submit"
        disabled={pending}
        className="flex items-center gap-2 rounded-full bg-[#CFAA59] px-6 py-2 text-xs font-medium text-white transition hover:bg-[#B99546]"
      >
        Kirim
        {pending ? <Spinner /> : <ArrowRight size={14} />}
      </button>
    </form>
  );
}
