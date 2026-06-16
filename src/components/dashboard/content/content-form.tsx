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

export interface ContentDefaults {
  id?: string;
  title?: string;
  slug?: string;
  category?: string | null;
  province?: string | null;
  city?: string | null;
  heroImage?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  shortDescription?: string | null;
  fullDescription?: string | null;
  youtubeUrl?: string | null;
  sketchfabUrl?: string | null;
  featured?: boolean;
  galleries?: { imageUrl: string }[];
}

function Err({ errors }: { errors?: string[] }) {
  if (!errors?.length) return null;
  return <p className="mt-1 text-xs text-error">{errors[0]}</p>;
}

export function ContentForm({
  kind,
  mode,
  action,
  defaults,
}: {
  kind: "cagar-budaya" | "opk";
  mode: "new" | "edit";
  action: Action;
  defaults?: ContentDefaults;
}) {
  const entity = kind === "opk" ? "OPK" : "Cagar Budaya";
  const [state, formAction, pending] = useActionState<ContentFormState, FormData>(
    action,
    undefined,
  );
  const [featured, setFeatured] = useState(defaults?.featured ?? false);
  const [heroImage, setHeroImage] = useState(defaults?.heroImage ?? "");
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [gallery, setGallery] = useState<string[]>(
    defaults?.galleries?.map((g) => g.imageUrl) ?? [],
  );
  const [galUploading, setGalUploading] = useState(false);
  const fe = state?.fieldErrors ?? {};
  const d = defaults;

  async function uploadOne(file: File): Promise<string> {
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Upload gagal.");
    return data.url as string;
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);
    try {
      setHeroImage(await uploadOne(file));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload gagal.");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  async function handleGalleryFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (!files.length) return;
    setUploadError(null);
    setGalUploading(true);
    try {
      for (const file of files) {
        const url = await uploadOne(file);
        setGallery((g) => [...g, url]);
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload gagal.");
    } finally {
      setGalUploading(false);
      e.target.value = "";
    }
  }

  return (
    <form action={formAction} className="p-margin-mobile md:p-margin-tablet lg:p-10">
      {mode === "edit" && d?.id ? (
        <input type="hidden" name="id" value={d.id} />
      ) : null}
      <input type="hidden" name="featured" value={String(featured)} />
      <input type="hidden" name="gallery" value={JSON.stringify(gallery)} />

      {/* Header */}
      <header className="mb-10 flex flex-col justify-between gap-gutter border-l-4 border-heritage-gold-deep pl-6 lg:flex-row lg:items-end">
        <div>
          <h1 className="mb-2 font-headline-xl text-headline-xl text-on-surface">
            {mode === "edit" ? `Editor ${entity}` : `Tambah ${entity}`}
          </h1>
          <p className="max-w-2xl font-body-md text-on-surface-variant">
            Lengkapi detail lalu publikasikan atau simpan sebagai draf.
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

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="lg:col-span-2">
          <label className={LABEL}>NAMA {entity.toUpperCase()}</label>
          <input
            name="title"
            defaultValue={d?.title ?? ""}
            placeholder={`Masukkan nama ${entity.toLowerCase()}...`}
            className="w-full border-b-2 border-border-subtle bg-transparent py-3 font-headline-md text-headline-md outline-none focus:border-heritage-gold-deep"
          />
          <Err errors={fe.title} />
        </div>

        <div className="lg:col-span-2">
          <label className={LABEL}>SLUG (opsional, otomatis dari nama)</label>
          <input
            name="slug"
            defaultValue={d?.slug ?? ""}
            placeholder="nama-otomatis"
            className={FIELD}
          />
        </div>

        {kind === "opk" ? (
          <div>
            <label className={LABEL}>KATEGORI / DOMAIN</label>
            <input
              name="category"
              defaultValue={d?.category ?? ""}
              placeholder="mis. Seni Pertunjukan"
              className={FIELD}
            />
          </div>
        ) : null}

        <div>
          <label className={LABEL}>PROVINSI</label>
          <input
            name="province"
            defaultValue={d?.province ?? ""}
            placeholder="mis. Gorontalo"
            className={FIELD}
          />
        </div>
        <div>
          <label className={LABEL}>KABUPATEN / KOTA</label>
          <input
            name="city"
            defaultValue={d?.city ?? ""}
            placeholder="mis. Kota Gorontalo"
            className={FIELD}
          />
        </div>

        <div className="lg:col-span-2">
          <label className={LABEL}>GAMBAR</label>
          <input type="hidden" name="heroImage" value={heroImage} />
          <div className="flex items-center gap-4">
            {heroImage ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={heroImage}
                alt="Pratinjau gambar"
                className="h-20 w-32 border border-border-subtle object-cover"
              />
            ) : (
              <div className="flex h-20 w-32 items-center justify-center border border-dashed border-outline-variant text-outline">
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
            {heroImage ? (
              <button
                type="button"
                onClick={() => setHeroImage("")}
                className="text-sm text-error hover:underline"
              >
                Hapus
              </button>
            ) : null}
          </div>
          {uploadError ? (
            <p className="mt-1 text-xs text-error">{uploadError}</p>
          ) : (
            <p className="mt-1 text-xs text-outline">
              PNG/JPG/WebP, maksimal 5MB.
            </p>
          )}
        </div>

        {/* Gallery (multi-upload) */}
        <div className="lg:col-span-2">
          <label className={LABEL}>GALERI FOTO</label>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6">
            {gallery.map((url, i) => (
              <div
                key={`${url}-${i}`}
                className="group relative aspect-square overflow-hidden border border-border-subtle"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={url}
                  alt={`Galeri ${i + 1}`}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() =>
                    setGallery((g) => g.filter((_, idx) => idx !== i))
                  }
                  aria-label="Hapus foto"
                  className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center bg-error text-white opacity-0 transition-opacity group-hover:opacity-100"
                >
                  <MaterialIcon name="close" className="text-sm" />
                </button>
              </div>
            ))}
            <label className="flex aspect-square cursor-pointer flex-col items-center justify-center border-2 border-dashed border-outline-variant text-outline transition-colors hover:border-heritage-gold-deep">
              <MaterialIcon
                name={galUploading ? "hourglass_empty" : "add_photo_alternate"}
                className="text-2xl"
              />
              <span className="mt-1 text-[10px] font-bold uppercase tracking-tighter">
                {galUploading ? "Mengunggah" : "Tambah"}
              </span>
              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                multiple
                onChange={handleGalleryFiles}
                disabled={galUploading}
                className="hidden"
              />
            </label>
          </div>
          <p className="mt-1 text-xs text-outline">
            Pilih beberapa foto sekaligus. {gallery.length} foto ditambahkan.
          </p>
        </div>

        <div>
          <label className={LABEL}>LATITUDE</label>
          <input
            name="latitude"
            defaultValue={d?.latitude ?? ""}
            placeholder="-0.5435"
            className={FIELD}
          />
          <Err errors={fe.latitude} />
        </div>
        <div>
          <label className={LABEL}>LONGITUDE</label>
          <input
            name="longitude"
            defaultValue={d?.longitude ?? ""}
            placeholder="123.0568"
            className={FIELD}
          />
          <Err errors={fe.longitude} />
        </div>

        <div className="lg:col-span-2">
          <label className={LABEL}>DESKRIPSI SINGKAT</label>
          <input
            name="shortDescription"
            defaultValue={d?.shortDescription ?? ""}
            placeholder="Ringkasan satu kalimat untuk kartu."
            className={FIELD}
          />
        </div>

        <div className="lg:col-span-2">
          <label className={LABEL}>DESKRIPSI LENGKAP</label>
          <textarea
            name="fullDescription"
            defaultValue={d?.fullDescription ?? ""}
            rows={8}
            placeholder="Tuliskan narasi sejarah dan detail penting..."
            className="w-full resize-none border border-border-subtle bg-white p-4 font-body-lg text-body-lg leading-relaxed outline-none focus:border-heritage-gold-deep"
          />
        </div>

        <div>
          <label className={LABEL}>YOUTUBE VIDEO URL</label>
          <input
            name="youtubeUrl"
            defaultValue={d?.youtubeUrl ?? ""}
            placeholder="https://youtube.com/watch?v=..."
            className={FIELD}
          />
        </div>
        <div>
          <label className={LABEL}>SKETCHFAB 3D (URL / ID)</label>
          <input
            name="sketchfabUrl"
            defaultValue={d?.sketchfabUrl ?? ""}
            placeholder="a89d2c6... atau URL"
            className={FIELD}
          />
        </div>

        <div className="lg:col-span-2">
          <button
            type="button"
            onClick={() => setFeatured((v) => !v)}
            className="flex items-center gap-3"
          >
            <span
              className={`flex h-6 w-6 items-center justify-center border ${
                featured
                  ? "border-heritage-gold-deep bg-heritage-gold-deep text-white"
                  : "border-outline text-transparent"
              }`}
            >
              <MaterialIcon name="check" className="text-sm" />
            </span>
            <span className="font-label-caps text-label-caps text-on-surface-variant">
              JADIKAN UNGGULAN (FEATURED)
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
