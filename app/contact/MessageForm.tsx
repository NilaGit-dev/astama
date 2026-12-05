"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { ArrowRight } from "lucide-react";
import { useActionState } from "react";
import { submitMessage } from "./action";

export const initialState = {
  success: false,
  errors: {
    name: "",
    body: "",
    company: "",
    email: "",
    phone: "",
    role: "",
  },
};

export function MessageForm() {
  const [state, formAction, pending] = useActionState(
    submitMessage,
    initialState,
  );
  return (
    <form className="space-y-3" action={formAction}>
      {state.success && <p className="text-green-500">Pesan terkirim!</p>}
      <div className="flex gap-3">
        <div className="flex-1 space-y-1">
          <Label htmlFor="name" className="text-xs">
            Nama Lengkap
          </Label>
          <Input
            id="name"
            name="name"
            placeholder="Masukkan nama anda"
            className="h-8 bg-white text-xxs"
          />
          <p className="text-red-500">{state.errors?.name}</p>
        </div>

        <div className="flex-1 space-y-1">
          <Label htmlFor="company" className="text-xs">
            Nama Perusahaan
          </Label>
          <Input
            id="company"
            name="company"
            placeholder="Nama perusahaan"
            className="h-8 bg-white text-xxs"
          />
          <p className="text-red-500">{state.errors?.company}</p>
        </div>
      </div>

      <div className="flex gap-3">
        <div className="flex-1 space-y-1">
          <Label htmlFor="role" className="text-xs">
            Jabatan
          </Label>
          <Input
            id="role"
            name="role"
            type="tel"
            placeholder="Masukkan jabatan"
            className="h-8 bg-white text-xxs"
          />
        </div>

        <div className="flex-1 space-y-1">
          <Label htmlFor="phone" className="text-xs">
            No. HP/WA
          </Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="Masukkan nomor"
            className="h-8 bg-white text-xxs"
          />
          <p className="text-red-500">{state.errors?.phone}</p>
        </div>
      </div>

      <div className="flex-1 space-y-3">
        <Label htmlFor="email" className="text-xs">
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Masukkan email"
          className="h-8 bg-white text-xxs"
        />
        <p className="text-red-500">{state.errors?.email}</p>
      </div>  

      <div className="space-y-1">
        <Label htmlFor="message" className="text-xs">
          Pesan
        </Label>
        <Textarea
          id="message"
          name="body"
          placeholder="Tulis pesan anda disini..."
          className="min-h-18 resize-none bg-white text-xxs"
        />
        <p className="text-red-500">{state.errors?.body}</p>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="flex items-center gap-2 rounded-full bg-[#CFAA59] px-6 py-2 text-xs font-medium text-white transition hover:bg-[#B99546]"
      >
        Kirim Pesan
        {pending ? <Spinner /> : <ArrowRight size={14} />}
      </button>
    </form>
  );
}
