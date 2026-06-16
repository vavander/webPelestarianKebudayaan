"use client";

import { useEffect, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { MaterialIcon } from "@/components/public/material-icon";

export interface ContentRow {
  id: string;
  name: string;
  secondary: string;
  status: "Published" | "Draft";
  date: string;
  thumbnailUrl: string;
}

type StatusFilter = "all" | "Published" | "Draft";

export function ContentList({
  eyebrow,
  title,
  addLabel,
  addHref,
  basePath,
  secondaryLabel,
  items,
  deleteAction,
  showPreview = true,
}: {
  eyebrow: string;
  title: string;
  addLabel: string;
  addHref: string;
  basePath: string;
  secondaryLabel: string;
  items: ContentRow[];
  deleteAction: (id: string) => Promise<{ ok: boolean; error?: string }>;
  showPreview?: boolean;
}) {
  const [filter, setFilter] = useState<StatusFilter>("all");
  const [query, setQuery] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<ContentRow | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [, startTransition] = useTransition();
  const router = useRouter();

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(t);
  }, [toast]);

  const filtered = items.filter((r) => {
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      r.name.toLowerCase().includes(q) ||
      r.secondary.toLowerCase().includes(q);
    const matchesStatus = filter === "all" || r.status === filter;
    return matchesQuery && matchesStatus;
  });

  function handleDelete() {
    if (!deleteTarget) return;
    const target = deleteTarget;
    setDeleteTarget(null);
    startTransition(async () => {
      const res = await deleteAction(target.id);
      setToast(
        res.ok
          ? `"${target.name}" berhasil dihapus.`
          : (res.error ?? "Gagal menghapus."),
      );
      if (res.ok) router.refresh();
    });
  }

  const TABS: { id: StatusFilter; label: string }[] = [
    { id: "all", label: "SEMUA" },
    { id: "Published", label: "PUBLISHED" },
    { id: "Draft", label: "DRAFT" },
  ];

  return (
    <div className="p-margin-mobile md:p-margin-tablet lg:p-10">
      {/* Header */}
      <div className="mb-8 flex flex-col justify-between gap-gutter md:flex-row md:items-end">
        <div>
          <span className="mb-2 block font-label-caps text-label-caps text-heritage-gold-deep">
            {eyebrow}
          </span>
          <h1 className="font-headline-xl text-headline-xl">{title}</h1>
        </div>
        <Link
          href={addHref}
          className="flex items-center gap-2 bg-primary px-6 py-3 font-label-caps text-label-caps text-on-primary transition-colors duration-300 hover:bg-heritage-gold-deep"
        >
          <MaterialIcon name="add" className="text-sm" />
          {addLabel}
        </Link>
      </div>

      {/* Filter & search */}
      <div className="flex flex-col items-center justify-between gap-gutter bg-surface-container-low p-4 md:flex-row">
        <div className="flex gap-4">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilter(t.id)}
              className={`px-4 py-2 font-label-caps text-label-caps transition-colors ${
                filter === t.id
                  ? "bg-primary text-on-primary"
                  : "border border-outline text-on-surface hover:bg-surface-variant"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="relative w-full md:w-96">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline">
            search
          </span>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Cari ${title.toLowerCase()}...`}
            className="w-full border-b border-outline bg-transparent py-2 pl-10 pr-4 font-body-md outline-none transition-colors focus:border-heritage-gold-deep"
          />
        </div>
      </div>

      {/* Table */}
      <div className="mt-8 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border-subtle bg-surface-container-low">
              {["THUMBNAIL", "NAMA", secondaryLabel.toUpperCase(), "STATUS", "TANGGAL DIBUAT"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-4 font-label-caps text-label-caps text-outline"
                  >
                    {h}
                  </th>
                ),
              )}
              <th className="px-4 py-4 text-right font-label-caps text-label-caps text-outline">
                AKSI
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {filtered.map((r) => (
              <tr
                key={r.id}
                className="group transition-colors hover:bg-surface-container"
              >
                <td className="px-4 py-4">
                  <div className="h-12 w-20 overflow-hidden bg-surface-dim grayscale transition-all duration-500 group-hover:grayscale-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={r.thumbnailUrl}
                      alt={r.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>
                </td>
                <td className="px-4 py-4 font-headline-md text-body-md font-semibold">
                  {r.name}
                </td>
                <td className="px-4 py-4 text-on-surface-variant">
                  {r.secondary}
                </td>
                <td className="px-4 py-4">
                  <span
                    className={`inline-flex items-center px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${
                      r.status === "Published"
                        ? "bg-secondary-container text-on-secondary-fixed-variant"
                        : "bg-surface-container-highest text-outline"
                    }`}
                  >
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-4 text-on-surface-variant">{r.date}</td>
                <td className="px-4 py-4 text-right">
                  <div className="flex justify-end gap-3">
                    {showPreview && (
                      <Link
                        href={`${basePath}/${r.id}/preview`}
                        title="Preview"
                        className="text-outline transition-colors hover:text-primary"
                      >
                        <MaterialIcon name="visibility" />
                      </Link>
                    )}
                    <Link
                      href={`${basePath}/${r.id}/edit`}
                      title="Edit"
                      className="text-outline transition-colors hover:text-heritage-gold-deep"
                    >
                      <MaterialIcon name="edit" />
                    </Link>
                    <button
                      title="Hapus"
                      onClick={() => setDeleteTarget(r)}
                      className="text-outline transition-colors hover:text-error"
                    >
                      <MaterialIcon name="delete" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-10 text-center text-on-surface-variant"
                >
                  Tidak ada data yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-stack-md flex flex-col items-center justify-between gap-4 md:flex-row">
        <span className="text-body-md text-on-surface-variant">
          Menampilkan {filtered.length} dari {items.length} entri
        </span>
        <div className="flex items-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center border border-outline text-outline transition-all hover:bg-primary hover:text-on-primary">
            <MaterialIcon name="chevron_left" />
          </button>
          <button className="flex h-10 w-10 items-center justify-center bg-primary font-bold text-on-primary">
            1
          </button>
          <button className="flex h-10 w-10 items-center justify-center border border-outline text-on-surface transition-all hover:bg-surface-variant">
            2
          </button>
          <button className="flex h-10 w-10 items-center justify-center border border-outline text-outline transition-all hover:bg-primary hover:text-on-primary">
            <MaterialIcon name="chevron_right" />
          </button>
        </div>
      </div>

      {/* Delete confirm */}
      {deleteTarget && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-primary/40"
            onClick={() => setDeleteTarget(null)}
          />
          <div className="relative w-full max-w-md border-t-4 border-error bg-white p-8 shadow-2xl">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-error/10 text-error">
                <MaterialIcon name="warning" filled className="text-3xl" />
              </div>
              <h2 className="font-headline-lg text-headline-lg">Hapus Entri?</h2>
            </div>
            <p className="mb-8 font-body-lg text-body-lg leading-relaxed text-on-surface-variant">
              Apakah Anda yakin ingin menghapus{" "}
              <span className="font-semibold text-primary">
                {deleteTarget.name}
              </span>
              ? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={handleDelete}
                className="flex-1 bg-error px-6 py-4 font-bold uppercase tracking-wider text-on-error transition-colors hover:bg-error-accent"
              >
                Hapus
              </button>
              <button
                onClick={() => setDeleteTarget(null)}
                className="flex-1 border border-outline px-6 py-4 font-bold uppercase tracking-wider text-primary transition-colors hover:bg-surface-variant/20"
              >
                Batal
              </button>
            </div>
          </div>
        </div>
      )}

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
