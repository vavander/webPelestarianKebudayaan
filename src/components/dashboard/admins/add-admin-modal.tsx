"use client";

import { useActionState, useEffect, useState } from "react";

import { createAdminAction, type CreateAdminState } from "@/server/actions/users";

const FIELD =
  "w-full border-x-0 border-t-0 border-b border-outline-variant bg-transparent px-0 py-2 outline-none transition-colors focus:border-heritage-gold-deep";
const LABEL = "font-label-caps text-label-caps text-primary block mb-2";

function FieldError({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="mt-1 text-xs text-error">{errors[0]}</p>;
}

export function AddAdminModal({
  onClose,
  onSuccess,
}: {
  onClose: () => void;
  onSuccess: () => void;
}) {
  const [active, setActive] = useState(true);
  const [state, formAction, pending] = useActionState<CreateAdminState, FormData>(
    createAdminAction,
    undefined,
  );

  useEffect(() => {
    if (state?.ok) onSuccess();
  }, [state, onSuccess]);

  const fe = (state && !state.ok ? state.fieldErrors : undefined) ?? {};

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary/40" onClick={onClose} />
      <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto border-t-4 border-heritage-gold-deep bg-white shadow-2xl">
        <div className="px-6 py-8 sm:px-10 sm:py-10">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <h3 className="font-headline-lg text-headline-lg">
                Tambah Akun Admin
              </h3>
              <p className="mt-1 text-sm text-outline">
                Daftarkan personel baru ke dalam sistem manajemen wilayah.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup"
              className="material-symbols-outlined text-outline transition-colors hover:text-primary"
            >
              close
            </button>
          </div>

          {state && !state.ok && state.error ? (
            <p className="mb-6 border-l-4 border-error bg-error/10 px-4 py-2 text-sm text-error">
              {state.error}
            </p>
          ) : null}

          <form action={formAction} className="space-y-6">
            <input type="hidden" name="isActive" value={String(active)} />
            <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className={LABEL}>NAMA LENGKAP</label>
                <input
                  name="fullName"
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  className={FIELD}
                />
                <FieldError errors={fe.fullName} />
              </div>
              <div>
                <label className={LABEL}>EMAIL</label>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="email@kemdikbud.go.id"
                  className={FIELD}
                />
                <FieldError errors={fe.email} />
              </div>
              <div>
                <label className={LABEL}>NOMOR TELEPON</label>
                <input
                  name="phoneNumber"
                  type="tel"
                  placeholder="08..."
                  className={FIELD}
                />
                <FieldError errors={fe.phoneNumber} />
              </div>
              <div className="sm:col-span-2">
                <label className={LABEL}>KANTOR/WILAYAH</label>
                <select name="officeName" className={`${FIELD} appearance-none`}>
                  <option value="">Pilih Kantor Wilayah</option>
                  <option>Sekretariat Utama - Pusat</option>
                  <option>BPK Wilayah XVII - Sulawesi Selatan</option>
                  <option>BPK Wilayah XVIII</option>
                </select>
              </div>
              <div className="flex items-center gap-4 pt-4 sm:col-span-2">
                <label className="font-label-caps text-label-caps text-primary">
                  STATUS
                </label>
                <button
                  type="button"
                  role="switch"
                  aria-checked={active}
                  onClick={() => setActive((v) => !v)}
                  className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors ${
                    active ? "bg-heritage-gold-deep" : "bg-surface-container-highest"
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                      active ? "translate-x-5" : "translate-x-0"
                    }`}
                  />
                </button>
                <span
                  className={`text-xs font-bold ${
                    active ? "text-heritage-gold-deep" : "text-outline"
                  }`}
                >
                  {active ? "ACTIVE" : "INACTIVE"}
                </span>
              </div>
              <div>
                <label className={LABEL}>PASSWORD</label>
                <input
                  name="password"
                  type="password"
                  required
                  placeholder="Minimal 8 karakter"
                  className={FIELD}
                />
                <FieldError errors={fe.password} />
              </div>
              <div>
                <label className={LABEL}>KONFIRMASI PASSWORD</label>
                <input
                  name="confirmPassword"
                  type="password"
                  required
                  className={FIELD}
                />
                <FieldError errors={fe.confirmPassword} />
              </div>
            </div>

            <div className="mt-12 flex items-center justify-end gap-6 border-t border-border-subtle pt-8">
              <button
                type="button"
                onClick={onClose}
                disabled={pending}
                className="text-sm font-semibold uppercase tracking-widest text-outline transition-colors hover:text-primary disabled:opacity-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={pending}
                className="bg-heritage-gold-deep px-12 py-3 text-sm font-bold uppercase tracking-widest text-white transition-all duration-300 hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
              >
                {pending ? "Menyimpan..." : "Simpan"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
