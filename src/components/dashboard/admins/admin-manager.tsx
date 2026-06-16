"use client";

import { useEffect, useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { MaterialIcon } from "@/components/public/material-icon";
import type { AdminAccount } from "@/lib/mock/admins";
import { deleteAdminAction } from "@/server/actions/users";
import { AddAdminModal } from "./add-admin-modal";
import { EditAdminModal } from "./edit-admin-modal";
import { DeleteAdminModal } from "./delete-admin-modal";

type StatusFilter = "all" | "active" | "inactive";

export function AdminManager({ admins }: { admins: AdminAccount[] }) {
  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<AdminAccount | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminAccount | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [, startTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const filtered = admins.filter((r) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.fullName.toLowerCase().includes(q) ||
      r.email.toLowerCase().includes(q);
    const matchesStatus =
      status === "all" || (status === "active" ? r.active : !r.active);
    return matchesQuery && matchesStatus;
  });

  function handleDeleteConfirm() {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setDeleteTarget(null);
    startTransition(async () => {
      const res = await deleteAdminAction(target.id);
      setToast(
        res.ok
          ? `Akun "${target.fullName}" berhasil dihapus.`
          : (res.error ?? "Gagal menghapus akun."),
      );
      if (res.ok) router.refresh();
    });
  }

  const STATUS_TABS: { id: StatusFilter; label: string }[] = [
    { id: "all", label: "SEMUA" },
    { id: "active", label: "AKTIF" },
    { id: "inactive", label: "NONAKTIF" },
  ];

  return (
    <div className="p-margin-mobile md:p-margin-tablet lg:p-10">
      {/* Header actions */}
      <div className="mb-12 flex flex-col justify-between gap-gutter md:flex-row md:items-end">
        <div>
          <div className="mb-4 h-[2px] w-20 bg-heritage-gold-deep" />
          <h1 className="font-headline-xl text-headline-xl text-primary">
            Manajemen Akun Admin
          </h1>
          <p className="mt-2 max-w-2xl text-on-surface-variant">
            Kelola hak akses dan profil administrator sistem untuk pelestarian
            cagar budaya di Wilayah XVII.
          </p>
        </div>
        <button
          onClick={() => setAddOpen(true)}
          className="flex items-center gap-2 bg-primary px-8 py-3 font-label-caps text-label-caps text-on-primary transition-all duration-300 hover:bg-heritage-gold-deep active:opacity-80"
        >
          <MaterialIcon name="add" className="!text-[18px]" />
          TAMBAH ADMIN
        </button>
      </div>

      {/* Filters & search */}
      <div className="mb-8 flex flex-col items-center justify-between gap-gutter border border-border-subtle bg-white p-6 md:flex-row">
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari nama atau email..."
            className="w-full border-b border-outline bg-transparent py-2 pl-10 pr-4 font-body-md text-on-surface outline-none transition-colors focus:border-heritage-gold-deep"
          />
        </div>
        <div className="flex w-full items-center gap-4 md:w-auto">
          <span className="font-label-caps text-label-caps text-on-surface-variant">
            FILTER STATUS:
          </span>
          <div className="flex bg-surface-container p-1">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setStatus(tab.id)}
                className={`px-4 py-1.5 font-label-caps text-label-caps transition-colors ${
                  status === tab.id
                    ? "bg-white text-primary shadow-sm"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Data table */}
      <div className="overflow-x-auto border border-border-subtle bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border-subtle bg-section-alt">
              {[
                "NAMA LENGKAP",
                "EMAIL",
                "KANTOR/WILAYAH",
                "ROLE",
                "STATUS",
                "TANGGAL DIBUAT",
              ].map((h) => (
                <th
                  key={h}
                  className="px-6 py-4 font-label-caps text-label-caps text-on-surface-variant"
                >
                  {h}
                </th>
              ))}
              <th className="px-6 py-4 text-right font-label-caps text-label-caps text-on-surface-variant">
                AKSI
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtered.map((r) => (
              <tr
                key={r.id}
                className="group transition-colors hover:bg-surface-bright"
              >
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-surface-container font-bold text-heritage-gold-deep">
                      {r.avatarUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={r.avatarUrl}
                          alt={r.fullName}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        r.initials
                      )}
                    </div>
                    <span className="font-medium text-on-surface">
                      {r.fullName}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5 text-on-surface-variant">{r.email}</td>
                <td className="px-6 py-5 text-on-surface-variant">{r.office}</td>
                <td className="px-6 py-5">
                  <span
                    className={`px-3 py-1 text-[11px] font-bold uppercase tracking-tighter ${
                      r.roleVariant === "primary"
                        ? "bg-primary-container text-on-primary-container"
                        : "bg-surface-container text-on-surface-variant"
                    }`}
                  >
                    {r.role}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <span
                    className={`flex items-center gap-1.5 ${
                      r.active ? "text-secondary" : "text-outline"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${
                        r.active ? "bg-secondary" : "bg-outline"
                      }`}
                    />
                    <span className="text-xs font-bold uppercase tracking-widest">
                      {r.active ? "Aktif" : "Nonaktif"}
                    </span>
                  </span>
                </td>
                <td className="px-6 py-5 text-on-surface-variant">
                  {r.createdAt}
                </td>
                <td className="px-6 py-5">
                  <div className="flex justify-end gap-2">
                    {r.roleVariant === "primary" ? (
                      <span className="px-2 py-2 text-xs italic text-outline">
                        Super User
                      </span>
                    ) : (
                      <>
                        <button
                          aria-label="Edit"
                          onClick={() => setEditTarget(r)}
                          className="p-2 transition-colors hover:text-heritage-gold-deep"
                        >
                          <MaterialIcon name="edit" className="!text-[20px]" />
                        </button>
                        <button
                          aria-label="Hapus"
                          onClick={() => setDeleteTarget(r)}
                          className="p-2 transition-colors hover:text-error"
                        >
                          <MaterialIcon name="delete" className="!text-[20px]" />
                        </button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-10 text-center text-on-surface-variant"
                >
                  Belum ada admin yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Footer count */}
        <div className="flex items-center justify-between border-t border-border-subtle bg-section-alt px-6 py-4">
          <span className="font-label-caps text-label-caps uppercase text-on-surface-variant">
            Menampilkan {filtered.length} dari {admins.length} Akun
          </span>
        </div>
      </div>

      {/* Modals */}
      {addOpen && (
        <AddAdminModal
          onClose={() => setAddOpen(false)}
          onSuccess={() => {
            setAddOpen(false);
            setToast("Akun admin berhasil dibuat.");
            router.refresh();
          }}
        />
      )}
      {editTarget && (
        <EditAdminModal
          admin={editTarget}
          onClose={() => setEditTarget(null)}
          onSuccess={() => {
            setEditTarget(null);
            setToast("Akun admin berhasil diperbarui.");
            router.refresh();
          }}
        />
      )}
      <DeleteAdminModal
        name={deleteTarget?.fullName ?? null}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDeleteConfirm}
      />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-8 left-1/2 z-[100] -translate-x-1/2">
          <div className="flex items-center gap-4 border-l-4 border-heritage-gold-deep bg-primary px-8 py-4 text-on-primary shadow-2xl">
            <MaterialIcon name="check_circle" className="text-heritage-gold-deep" />
            <span className="font-label-caps text-label-caps tracking-wider">
              {toast}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
