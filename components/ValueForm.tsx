"use client";

import { ArrowRight } from "lucide-react";
import { Spinner } from "./ui/spinner";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { useActionState } from "react";

type State = {
  success: boolean;
  errors: {
    title: string;
    description: string;
  };
};

export const initialState = {
  success: false,
  errors: {
    title: "",
    description: "",
  },
};

export type ValueFormProps = {
  onSubmit: (prevState: State, formData: FormData) => Promise<State>;
  defaultValue?: {
    id?: number;
    title?: string;
    description?: string;
  };
  successMessage?: string;
};

export function ValueForm(props: ValueFormProps) {
  const [state, formAction, pending] = useActionState(
    props.onSubmit,
    initialState,
  );

  return (
    <form className="space-y-3" action={formAction}>
      {state.success && props.successMessage && (
        <p className="text-green-500">{props.successMessage}</p>
      )}
      <div className="flex gap-3">
        <div className="flex-1 space-y-1">
          <input
            type="hidden"
            name="id"
            defaultValue={props.defaultValue?.id}
          />

          <Label htmlFor="title" className="text-xs">
            Nilai Perusahaan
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
