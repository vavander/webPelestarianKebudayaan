import { z } from "zod";
import { RoleEnum, cuidSchema } from "./shared";

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(1, "Password wajib diisi"),
});

const passwordSchema = z
  .string()
  .min(8, "Password minimal 8 karakter")
  .max(72, "Password maksimal 72 karakter"); // bcrypt hard limit

// Super user creating an admin account.
export const createUserSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email("Email tidak valid"),
  password: passwordSchema,
  role: RoleEnum.default("ADMIN"),
});

// Super user editing an account. Password optional (only when changing it).
export const updateUserSchema = z.object({
  id: cuidSchema,
  name: z.string().min(2).max(120),
  email: z.string().email("Email tidak valid"),
  password: passwordSchema.optional().or(z.literal("")),
  role: RoleEnum,
  isActive: z.boolean(),
});

// Matches the "Tambah Admin" modal form fields. Always creates an ADMIN.
export const createAdminSchema = z
  .object({
    fullName: z.string().min(2, "Nama minimal 2 karakter").max(120),
    email: z.string().email("Email tidak valid"),
    phoneNumber: z.string().max(30).optional().or(z.literal("")),
    officeName: z.string().max(120).optional().or(z.literal("")),
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Konfirmasi password tidak cocok",
    path: ["confirmPassword"],
  });

// Super user editing an existing admin. Password optional (only when changing).
export const updateAdminSchema = z.object({
  id: cuidSchema,
  fullName: z.string().min(2, "Nama minimal 2 karakter").max(120),
  email: z.string().email("Email tidak valid"),
  phoneNumber: z.string().max(30).optional().or(z.literal("")),
  officeName: z.string().max(120).optional().or(z.literal("")),
  password: passwordSchema.optional().or(z.literal("")),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type CreateAdminInput = z.infer<typeof createAdminSchema>;
export type UpdateAdminInput = z.infer<typeof updateAdminSchema>;
