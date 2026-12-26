"use server";

import { getUploadAuthParams } from "@imagekit/next/server";

export async function getImageKitAuth() {
  const { token, expire, signature } = getUploadAuthParams({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY!,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  });

  return {
    token,
    expire,
    signature,
    publicKey: process.env.IMAGEKIT_PUBLIC_KEY!,
  };
}

export async function deleteImageKitFile(fileId: string) {
  const response = await fetch(
    `https://api.imagekit.io/v1/files/${encodeURIComponent(fileId)}`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${process.env.IMAGEKIT_PRIVATE_KEY}:`,
        ).toString("base64")}`,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to delete ImageKit file");
  }
}
