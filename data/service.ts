import * as z from "zod";

export const Service = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  imageUrl: z.url(),
});
