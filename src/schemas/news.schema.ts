import { z } from "zod";
import { ContentStatusEnum, emptyToUndef } from "./shared";

export const newsFormSchema = z.object({
  title: z.string().min(3, "Judul minimal 3 karakter").max(200),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  image: z.string().max(2048).optional(),
  date: z.preprocess(emptyToUndef, z.coerce.date().optional()),
  status: ContentStatusEnum.default("DRAFT"),
});

export type NewsFormInput = z.infer<typeof newsFormSchema>;
