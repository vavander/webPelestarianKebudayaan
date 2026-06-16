import { z } from "zod";
import { ContentStatusEnum, emptyToUndef } from "./shared";

// Matches the CMS editor form. Only `title` is strictly required so drafts can
// be saved freely; the rest are optional and stored as null/empty when blank.
export const cagarBudayaFormSchema = z.object({
  title: z.string().min(3, "Nama minimal 3 karakter").max(160),
  slug: z.string().max(160).optional(),
  province: z.string().max(120).optional(),
  city: z.string().max(120).optional(),
  heroImage: z.string().max(2048).optional(),
  latitude: z.preprocess(
    emptyToUndef,
    z.coerce.number().min(-90).max(90).optional(),
  ),
  longitude: z.preprocess(
    emptyToUndef,
    z.coerce.number().min(-180).max(180).optional(),
  ),
  shortDescription: z.string().max(300).optional(),
  fullDescription: z.string().optional(),
  youtubeUrl: z.string().max(2048).optional(),
  sketchfabUrl: z.string().max(2048).optional(),
  featured: z.preprocess((v) => v === "true" || v === true, z.boolean()),
  status: ContentStatusEnum.default("DRAFT"),
  gallery: z.array(z.string().max(2048)).max(30).default([]),
});

export type CagarBudayaFormInput = z.infer<typeof cagarBudayaFormSchema>;
