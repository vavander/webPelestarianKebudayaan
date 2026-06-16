import { z } from "zod";

export const MediaTypeEnum = z.enum(["IMAGE", "YOUTUBE", "SKETCHFAB"]);

// A single media item attached to a CagarBudaya or OPK.
// `url` semantics depend on `type`:
//   IMAGE     -> uploaded image URL
//   YOUTUBE   -> 11-char video id OR a full youtube/youtu.be url
//   SKETCHFAB -> model id OR a full sketchfab.com url
export const mediaItemSchema = z
  .object({
    type: MediaTypeEnum,
    url: z.string().min(1, "URL/ID wajib diisi").max(2048),
    caption: z.string().max(280).optional().nullable(),
    sortOrder: z.number().int().min(0).default(0),
  })
  .superRefine((val, ctx) => {
    if (val.type === "YOUTUBE") {
      const ok =
        /^[a-zA-Z0-9_-]{11}$/.test(val.url) ||
        /youtu(?:\.be|be\.com)/.test(val.url);
      if (!ok) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["url"],
          message: "Harus berupa ID atau URL YouTube yang valid",
        });
      }
    }
    if (val.type === "SKETCHFAB") {
      const ok =
        /^[a-zA-Z0-9]{16,40}$/.test(val.url) ||
        /sketchfab\.com/.test(val.url);
      if (!ok) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["url"],
          message: "Harus berupa ID atau URL Sketchfab yang valid",
        });
      }
    }
    if (val.type === "IMAGE" && !/^https?:\/\/|^\//.test(val.url)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["url"],
        message: "URL gambar tidak valid",
      });
    }
  });

export type MediaItemInput = z.infer<typeof mediaItemSchema>;

export const mediaListSchema = z.array(mediaItemSchema).max(50);

// Upload constraints enforced by /api/upload
export const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB
export const ALLOWED_IMAGE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/webp",
] as const;
