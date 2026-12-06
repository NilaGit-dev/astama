"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { ArrowRight } from "lucide-react";
import { useActionState } from "react";
import { submitService } from "./action";

export const initialState = {
  success: false,
  errors: {
    title: "",
    description: "",
    imageUrl: "",
  },
};

export type ServiceFormProps = {
  defaultValue?: {
    id?: number;
    title: string;
    description: string;
    imageUrl: string;
  };
};

export function ServiceForm(props: ServiceFormProps) {
  const [state, formAction, pending] = useActionState(
    submitService,
    initialState,
  );
  return (
    <form className="space-y-3" action={formAction}>
      {state.success && (
        <p className="text-green-500">Product & Jasa terubah!</p>
      )}
      <div className="flex gap-3">
        <div className="flex-1 space-y-1">
          <input
            type="hidden"
            name="id"
            defaultValue={props.defaultValue?.id}
          />

          <Label htmlFor="title" className="text-xs">
            Nama Product & Jasa
          </Label>
          <Input
            id="title"
            name="title"
            defaultValue={props.defaultValue?.title}
            placeholder="Masukkan nama product & jasa"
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
            defaultValue={props.defaultValue?.description}
            placeholder="Masukkan deskripsi"
            className="h-8 bg-white text-xxs"
          />
          <p className="text-red-500">{state.errors?.description}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 space-y-1">
          <Label htmlFor="role" className="text-xs">
            URL Gambar
          </Label>
          <Input
            id="imageUrl"
            name="imageUrl"
            type="text"
            defaultValue={props.defaultValue?.imageUrl}
            placeholder="Masukkan Image URL"
            className="h-8 bg-white text-xxs"
          />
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
