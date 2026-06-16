"use client";

import { useActionState, useState } from "react";

import { MaterialIcon } from "@/components/public/material-icon";
import type { ContentFormState } from "@/server/actions/cagar-budaya";

const LABEL = "font-label-caps text-label-caps text-on-surface-variant block mb-2";
const FIELD =
  "w-full border-x-0 border-t-0 border-b border-border-subtle bg-transparent py-2 outline-none transition-colors focus:border-heritage-gold-deep";

type Action = (
  prev: ContentFormState,
  fd: FormData,
) => Promise<ContentFormState>;

export interface NewsDefaults {
  id?: string;
  title?: string;
  description?: string | null;
  image?: string | null;
  date?: string; // yyyy-mm-dd
}

function Err({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="mt-1 text-xs text-error">{errors[0]}</p>;
}

export function NewsForm({
  mode,
  action,
  defaults,
}: {
  mode: "new" | "edit";
  action: Action;
  defaults?: NewsDefaults;
}) {
  const [state, formAction, pending] = useActionState<ContentFormState, FormData>(
    action,
    undefined,
  );
  const [image, setImage] = useState(defaults?.image ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const fe = state?.fieldErrors ?? {};

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload gagal.");
      setImage(data.url as string);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload gagal.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <form
      action={formAction}
      className="p-margin-mobile md:p-margin-tablet lg:p-10"
    >
      {mode === "edit" && defaults?.id ? (
        <input type="hidden" name="id" value={defaults.id} />
      ) : null}
      <input type="hidden" name="image" value={image} />

      {/* Header */}
      <header className="mb-10 flex flex-col justify-between gap-gutter border-l-4 border-heritage-gold-deep pl-6 lg:flex-row lg:items-end">
        <div>
          <h1 className="mb-2 font-headline-xl text-headline-xl text-on-surface">
            {mode === "edit" ? "Editor Berita" : "Tambah Berita"}
          </h1>
          <p className="max-w-2xl font-body-md text-on-surface-variant">
            Isi judul, gambar, dan deskripsi berita.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="submit"
            name="status"
            value="DRAFT"
            disabled={pending}
            className="border border-primary px-6 py-3 font-label-caps text-label-caps text-primary transition-colors hover:bg-primary hover:text-on-primary disabled:opacity-50"
          >
            Simpan Draf
          </button>
          <button
            type="submit"
            name="status"
            value="PUBLISHED"
            disabled={pending}
            className="bg-heritage-gold-deep px-6 py-3 font-label-caps text-label-caps text-white transition-colors hover:bg-primary disabled:opacity-50"
          >
            {pending ? "Menyimpan..." : "Publikasikan"}
          </button>
        </div>
      </header>

      {state?.error ? (
        <p className="mb-8 border-l-4 border-error bg-error/10 px-4 py-2 text-sm text-error">
          {state.error}
        </p>
      ) : null}

      <div className="grid max-w-3xl grid-cols-1 gap-8">
        <div>
          <label className={LABEL}>JUDUL BERITA</label>
          <input
            name="title"
            defaultValue={defaults?.title ?? ""}
            placeholder="Masukkan judul berita..."
            className="w-full border-b-2 border-border-subtle bg-transparent py-3 font-headline-md text-headline-md outline-none focus:border-heritage-gold-deep"
          />
          <Err errors={fe.title} />
        </div>

        <div>
          <label className={LABEL}>TANGGAL</label>
          <input
            type="date"
            name="date"
            defaultValue={defaults?.date ?? ""}
            className={`${FIELD} max-w-xs`}
          />
          <p className="mt-1 text-xs text-outline">
            Dipakai untuk badge tanggal di kartu berita. Kosong = hari ini.
          </p>
        </div>

        <div>
          <label className={LABEL}>GAMBAR</label>
          <div className="flex items-center gap-4">
            {image ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={image}
                alt="Pratinjau"
                className="h-24 w-40 border border-border-subtle object-cover"
              />
            ) : (
              <div className="flex h-24 w-40 items-center justify-center border border-dashed border-outline-variant text-outline">
                <MaterialIcon name="image" className="text-2xl" />
              </div>
            )}
            <label className="cursor-pointer border border-primary px-4 py-2 font-label-caps text-label-caps text-primary transition-colors hover:bg-primary hover:text-on-primary">
              {uploading ? "Mengunggah..." : "Pilih Gambar"}
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleFile}
                disabled={uploading}
                className="hidden"
              />
            </label>
            {image ? (
              <button
                type="button"
                onClick={() => setImage("")}
                className="text-sm text-error hover:underline"
              >
                Hapus
              </button>
            ) : null}
          </div>
          {uploadError ? (
            <p className="mt-1 text-xs text-error">{uploadError}</p>
          ) : (
            <p className="mt-1 text-xs text-outline">PNG/JPG/WebP, maks 5MB.</p>
          )}
        </div>

        <div>
          <label className={LABEL}>DESKRIPSI</label>
          <textarea
            name="description"
            defaultValue={defaults?.description ?? ""}
            rows={10}
            placeholder="Tulis isi berita..."
            className="w-full resize-none border border-border-subtle bg-white p-4 font-body-lg text-body-lg leading-relaxed outline-none focus:border-heritage-gold-deep"
          />
          <Err errors={fe.description} />
        </div>
      </div>
    </form>
  );
}
