import { z } from "zod";

export const ContentStatusEnum = z.enum(["DRAFT", "PUBLISHED"]);
export type ContentStatusInput = z.infer<typeof ContentStatusEnum>;

export const RoleEnum = z.enum(["ADMIN", "SUPER_USER"]);
export type RoleInput = z.infer<typeof RoleEnum>;

// Slugs are generated server-side from `name`, but validated when present.
export const slugSchema = z
  .string()
  .min(1)
  .max(140)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug tidak valid");

// IDs are UUIDs in the DB; accept any non-empty id string.
export const cuidSchema = z.string().min(1);

// Treat empty form strings as "not provided".
export const emptyToUndef = (v: unknown) =>
  v === "" || v == null ? undefined : v;

// Parse a JSON-encoded string array from a hidden form field.
export function parseStringArray(v: FormDataEntryValue | null): string[] {
  if (typeof v !== "string" || !v) return [];
  try {
    const a = JSON.parse(v);
    return Array.isArray(a) ? a.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
