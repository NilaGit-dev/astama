
"use client";

import { useActionState } from "react";
import { updateProfile } from "./action";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

import { Save } from "lucide-react";
import type { profileTable } from "@/db";

type Profile = typeof profileTable.$inferSelect;

type ProfileFormProps = {
  defaultValue: Profile;
};

const initialState = {
  success: false,
  message: "",
  errors: {
    about: "",
    name: "",
  },
};

export function ProfileForm({
  defaultValue,
}: ProfileFormProps) {
  const [state, formAction, pending] = useActionState(
    updateProfile,
    initialState,
  );

  return (
    <form action={formAction} className="space-y-6">
      <input
        type="hidden"
        name="id"
        value={defaultValue.id}
      />

      {/* TENTANG PERUSAHAAN */}
      <section className="space-y-3 rounded-xl border p-5">
        <h2 className="font-semibold">
          Tentang Perusahaan
        </h2>

        <div className="space-y-2">
          <Label htmlFor="about">
            Deskripsi Perusahaan
          </Label>

          <Textarea
            id="about"
            name="about"
            defaultValue={defaultValue.about}
            placeholder="Masukkan deskripsi perusahaan"
            rows={4}
          />

          <p className="text-sm text-red-500">
            {state.errors?.about}
          </p>
        </div>
      </section>

      {/* INFORMASI PROFIL PERUSAHAAN */}
      <section className="space-y-4 rounded-xl border p-5">
        <h2 className="font-semibold">
          Informasi Profil Perusahaan
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Nama Perusahaan</Label>
            <Input
              id="name"
              name="name"
              defaultValue={defaultValue.name}
              placeholder="Nama perusahaan"
            />
            <p className="text-sm text-red-500">
              {state.errors?.name}
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Alamat Perusahaan</Label>
            <Input
              id="address"
              name="address"
              defaultValue={defaultValue.address}
              placeholder="Alamat perusahaan"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="founded_at">Tanggal Berdiri</Label>
            <Input
              id="founded_at"
              name="founded_at"
              defaultValue={defaultValue.founded_at}
              placeholder="Tanggal berdiri"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="deed_number">No. Akta</Label>
            <Input
              id="deed_number"
              name="deed_number"
              defaultValue={defaultValue.deed_number}
              placeholder="Nomor akta"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notary_name">Nama Notaris</Label>
            <Input
              id="notary_name"
              name="notary_name"
              defaultValue={defaultValue.notary_name}
              placeholder="Nama notaris"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="ahu_number">No. AHU</Label>
            <Input
              id="ahu_number"
              name="ahu_number"
              defaultValue={defaultValue.ahu_number}
              placeholder="Nomor AHU"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="npwp">NPWP</Label>
            <Input
              id="npwp"
              name="npwp"
              defaultValue={defaultValue.npwp}
              placeholder="Nomor NPWP"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="pkp_number">No. PKP</Label>
            <Input
              id="pkp_number"
              name="pkp_number"
              defaultValue={defaultValue.pkp_number}
              placeholder="Nomor PKP"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="director_name">Nama Direktur</Label>
            <Input
              id="director_name"
              name="director_name"
              defaultValue={defaultValue.director_name}
              placeholder="Nama direktur"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Perusahaan</Label>
            <Input
              id="email"
              name="email"
              defaultValue={defaultValue.email}
              placeholder="Email perusahaan"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="phone">No. Telepon</Label>
            <Input
              id="phone"
              name="phone"
              defaultValue={defaultValue.phone}
              placeholder="Nomor telepon"
            />
          </div>
        </div>
      </section>

      {/* STRUKTUR ORGANISASI */}
      <section className="space-y-3 rounded-xl border p-5">
        <h2 className="font-semibold">
          Struktur Organisasi
        </h2>

        <div className="space-y-2">
          <Label htmlFor="organization_chart_image_url">
            Link Gambar Struktur Organisasi
          </Label>

          <Input
            id="organization_chart_image_url"
            name="organization_chart_image_url"
            defaultValue={
              defaultValue.organization_chart_image_url
            }
            placeholder="Masukkan URL gambar struktur organisasi"
          />
        </div>
      </section>

      {/* TOMBOL SIMPAN */}
      <div className="flex justify-end">
        <Button
          type="submit"
          disabled={pending}
          className="bg-[#CFAA59] text-white hover:bg-[#B99546]"
        >
          {pending ? (
            <>
              <Spinner />
              Menyimpan...
            </>
          ) : (
            <>
              <Save size={16} />
              Simpan Perubahan
            </>
          )}
        </Button>
      </div>

      {state.success && (
        <p className="text-right text-sm text-green-600">
          {state.message}
        </p>
      )}

      {!state.success && state.message && (
        <p className="text-right text-sm text-red-500">
          {state.message}
        </p>
      )}
    </form>
  );
}
