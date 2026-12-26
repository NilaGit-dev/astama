"use client";

import { ArrowRight } from "lucide-react";
import { Spinner } from "./ui/spinner";
import { Label } from "./ui/label";
import { Input } from "./ui/input";
import { startTransition, useActionState, useRef, useState } from "react";
import { getImageKitAuth } from "@/lib/imagekit";
import { upload } from "@imagekit/next";

type State = {
  success: boolean;
  errors: {
    title: string;
    description: string;
    imageUrl: string;
  };
};

export const initialState = {
  success: false,
  errors: {
    title: "",
    description: "",
    imageUrl: "",
  },
};

export type ServiceFormProps = {
  onSubmit: (prevState: State, formData: FormData) => Promise<State>;
  defaultValue?: {
    id?: number;
    title?: string;
    description?: string;
    imageUrl?: string;
    imageId?: string;
  };
  successMessage?: string;
};

export function ServiceForm(props: ServiceFormProps) {
  const [state, formAction, isSubmitting] = useActionState(
    props.onSubmit,
    initialState,
  );

  const [previewUrl, setPreviewUrl] = useState(props.defaultValue?.imageUrl);
  const [isUploading, setIsUploading] = useState(false);
  const [errorUpload, setErrorUpload] = useState("");

  function handleChangeImage(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    const formData = new FormData(event.currentTarget);
    event.preventDefault();
    const file = formData.get("image");

    if (file instanceof File && file.size > 0) {
      try {
        setIsUploading(true);
        setErrorUpload("");

        const auth = await getImageKitAuth();
        const result = await upload({
          file,
          fileName: file.name,
          token: auth.token,
          expire: auth.expire,
          signature: auth.signature,
          publicKey: auth.publicKey,
          folder: "/services",
        });

        if (result.url && result.fileId) {
          formData.delete("image");
          formData.set("imageUrl", result.url);
          formData.set("imageId", result.fileId);

          if (props.defaultValue?.imageId) {
            formData.set("oldImageId", props.defaultValue?.imageId);
          }
        }
      } catch (err) {
        setErrorUpload("Gagal upload image, coba lagi");
        return;
      } finally {
        setIsUploading(false);
      }
    } else {
      formData.set("imageUrl", props.defaultValue?.imageUrl ?? "");
      formData.set("imageId", props.defaultValue?.imageId ?? "");
    }

    startTransition(() => {
      formAction(formData);
    });
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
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
            Nama Produk & Jasa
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
            Gambar
          </Label>

          <Input
            id="image"
            name="image"
            type="file"
            placeholder="Upload image"
            className="h-8 bg-white text-xxs"
            onChange={handleChangeImage}
          />

          {previewUrl && <img src={previewUrl} />}

          <p className="text-red-500">
            {state.errors?.imageUrl || errorUpload}
          </p>
        </div>
      </div>

      <button
        type="submit"
        disabled={isUploading || isSubmitting}
        className="flex items-center gap-2 rounded-full bg-[#CFAA59] px-6 py-2 text-xs font-medium text-white transition hover:bg-[#B99546]"
      >
        {isUploading
          ? "Mengunggah gambar..."
          : isSubmitting
            ? "Menyimpan data..."
            : "Kirim"}
        {isUploading || isSubmitting ? <Spinner /> : <ArrowRight size={14} />}
      </button>
    </form>
  );
}
