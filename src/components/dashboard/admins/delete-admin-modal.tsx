"use client";

import { MaterialIcon } from "@/components/public/material-icon";

export function DeleteAdminModal({
  name,
  onClose,
  onConfirm,
}: {
  name: string | null;
  onClose: () => void;
  onConfirm: () => void;
}) {
  if (!name) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-primary/40" onClick={onClose} />
      <div className="relative w-full max-w-md border-t-4 border-error bg-white p-8 shadow-2xl">
        <div className="mb-6 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error/10 text-error">
            <MaterialIcon name="warning" filled className="text-3xl" />
          </div>
          <h2 className="font-headline-lg text-headline-lg">
            Hapus Akun Admin?
          </h2>
        </div>
        <p className="mb-8 font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
          Apakah Anda yakin ingin menghapus akun{" "}
          <span className="font-semibold text-primary">{name}</span>? Tindakan
          ini tidak dapat dibatalkan. Data administratif terkait pengguna ini
          akan diarsipkan secara permanen.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            onClick={onConfirm}
            className="flex-1 bg-error px-6 py-4 font-bold uppercase tracking-wider text-on-error transition-colors hover:bg-error-accent"
          >
            Hapus Akun
          </button>
          <button
            onClick={onClose}
            className="flex-1 border border-outline px-6 py-4 font-bold uppercase tracking-wider text-primary transition-colors hover:bg-surface-variant/20"
          >
            Batal
          </button>
        </div>
      </div>
    </div>
  );
}
