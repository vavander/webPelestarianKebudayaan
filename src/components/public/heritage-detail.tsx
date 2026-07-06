"use client";

import { useState } from "react";

import { MaterialIcon } from "./material-icon";
import { ShareButtons } from "./share-buttons";
import {
  youtubeEmbedUrl,
  sketchfabEmbedUrl,
  mapEmbedUrl,
} from "@/lib/embeds";

const FALLBACK_HERO =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuC3viHlOLlsBNMcoTY9dLKUnFaclHO8iSb3hEKE7esuhTYw9e72vfE8JtTemWxDAjo-qmscy6Sh-TSSX9oqYtWdUL1fY3dfGIbP7BntU3rvn5UU9Jt4sYTLWpZ4Jn04uM3kV01c7bkLvSbV8dIs54-Eima4eNFrZz9ukO1Jx5lEjwjEQjq14uhNbX1FqNlFcg4zxxtl0LKkHXDpJnrb-1HYf41SZc9jvy38rnJL7e_pzIzuNRmvShCAvEByYTw8dv1jLCZt7dakaeTX";

export interface HeritageDetailData {
  eyebrow: string;
  title: string;
  location: string;
  description?: string | null;
  heroImage?: string | null;
  youtubeUrl?: string | null;
  sketchfabUrl?: string | null;
  gallery?: string[];
  latitude?: number | null;
  longitude?: number | null;
}

type TabId = "ikhtisar" | "galeri" | "3d" | "peta" | "video";

function EmptyPanel({ icon, text }: { icon: string; text: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 border border-border-subtle bg-section-alt py-24 text-center">
      <MaterialIcon name={icon} className="text-5xl text-outline" />
      <p className="font-body-md text-on-surface-variant">{text}</p>
    </div>
  );
}

export function HeritageDetail(props: HeritageDetailData) {
  const {
    eyebrow,
    title,
    location,
    description,
    heroImage,
    youtubeUrl,
    sketchfabUrl,
    gallery = [],
    latitude,
    longitude,
  } = props;

  const hero = heroImage || FALLBACK_HERO;
  const images = gallery.length > 0 ? gallery : heroImage ? [heroImage] : [];
  const video = youtubeEmbedUrl(youtubeUrl);
  const sketchfab = sketchfabEmbedUrl(sketchfabUrl);
  const map = mapEmbedUrl(latitude, longitude);

  const [tab, setTab] = useState<TabId>("ikhtisar");

  const TABS: { id: TabId; label: string; icon: string }[] = [
    { id: "ikhtisar", label: "Ikhtisar", icon: "article" },
    { id: "galeri", label: "Galeri", icon: "photo_library" },
    { id: "3d", label: "Tur 3D", icon: "view_in_ar" },
    { id: "peta", label: "Peta", icon: "map" },
    { id: "video", label: "Video", icon: "play_circle" },
  ];

  return (
    <div className="bg-white text-on-surface">
      {/* Hero */}
      <section className="relative flex h-[80vh] w-full items-end overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/30" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="relative z-10 mx-auto w-full max-w-container-max px-margin-mobile pb-16 lg:px-margin-desktop">
          <div className="max-w-3xl">
            <span className="font-label-caps text-label-caps uppercase tracking-[0.25em] text-heritage-gold-deep">
              {eyebrow}
            </span>
            <div className="mt-3 mb-4 h-[2px] w-16 bg-heritage-gold-deep" />
            <h1 className="font-headline-xl text-[40px] leading-tight text-white sm:text-headline-xl">
              {title}
            </h1>
            {location ? (
              <div className="mt-4 flex items-center gap-2 font-nav-link text-white/80">
                <MaterialIcon name="location_on" className="text-sm" />
                <span>{location}</span>
              </div>
            ) : null}
            <div className="mt-6">
              <ShareButtons title={title} />
            </div>
          </div>
        </div>
      </section>

      {/* Sticky sub-menu */}
      <nav className="sticky top-16 z-30 border-b border-white/10 bg-[#0F0F0F]">
        <div className="mx-auto flex max-w-container-max gap-2 overflow-x-auto px-margin-mobile lg:px-margin-desktop">
          {TABS.map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex shrink-0 items-center gap-2 border-b-2 px-5 py-4 font-nav-link text-nav-link uppercase tracking-wider transition-colors ${
                  active
                    ? "border-heritage-gold-deep text-heritage-gold-deep"
                    : "border-transparent text-white/60 hover:text-white"
                }`}
              >
                <MaterialIcon name={t.icon} className="text-[18px]" filled={active} />
                {t.label}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Panels */}
      <main className="mx-auto max-w-container-max px-margin-mobile py-stack-md lg:px-margin-desktop">
        {/* Ikhtisar */}
        {tab === "ikhtisar" && (
          <div className="grid grid-cols-12 gap-gutter">
            <div className="col-span-12 lg:col-span-8">
              <div className="mb-8 flex items-center gap-4">
                <div className="h-[2px] w-12 bg-heritage-gold-deep" />
                <h2 className="font-headline-lg text-headline-lg">
                  Tentang {title}
                </h2>
              </div>
              {description ? (
                <p className="whitespace-pre-line font-body-lg text-body-lg leading-relaxed text-on-surface/80 first-letter:float-left first-letter:mr-3 first-letter:font-headline-xl first-letter:text-5xl first-letter:text-heritage-gold-deep">
                  {description}
                </p>
              ) : (
                <p className="font-body-lg text-body-lg text-on-surface-variant">
                  Deskripsi untuk warisan ini belum tersedia.
                </p>
              )}
            </div>
            <aside className="col-span-12 lg:col-span-4">
              <div className="border border-border-subtle bg-section-alt p-8">
                <h3 className="mb-6 font-label-caps text-label-caps uppercase tracking-widest text-heritage-gold-deep">
                  Informasi
                </h3>
                <dl className="space-y-5 text-sm">
                  <div>
                    <dt className="font-label-caps text-[10px] uppercase text-outline">
                      Kategori
                    </dt>
                    <dd className="mt-1 font-medium">{eyebrow}</dd>
                  </div>
                  <div>
                    <dt className="font-label-caps text-[10px] uppercase text-outline">
                      Lokasi
                    </dt>
                    <dd className="mt-1 font-medium">{location || "-"}</dd>
                  </div>
                  <div>
                    <dt className="font-label-caps text-[10px] uppercase text-outline">
                      Koordinat
                    </dt>
                    <dd className="mt-1 font-medium">
                      {latitude != null && longitude != null
                        ? `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
                        : "-"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-label-caps text-[10px] uppercase text-outline">
                      Media
                    </dt>
                    <dd className="mt-1 flex flex-wrap gap-2">
                      {images.length > 0 && (
                        <span className="bg-surface-container px-2 py-0.5 text-xs">
                          {images.length} Foto
                        </span>
                      )}
                      {sketchfab && (
                        <span className="bg-surface-container px-2 py-0.5 text-xs">
                          3D
                        </span>
                      )}
                      {video && (
                        <span className="bg-surface-container px-2 py-0.5 text-xs">
                          Video
                        </span>
                      )}
                      {map && (
                        <span className="bg-surface-container px-2 py-0.5 text-xs">
                          Peta
                        </span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>
        )}

        {/* Galeri */}
        {tab === "galeri" &&
          (images.length > 0 ? (
            <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
              {images.map((src, i) => (
                <div
                  key={i}
                  className="group relative aspect-[4/3] overflow-hidden border border-border-subtle"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Galeri ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              ))}
            </div>
          ) : (
            <EmptyPanel icon="photo_library" text="Belum ada foto galeri." />
          ))}

        {/* Tur 3D */}
        {tab === "3d" &&
          (sketchfab ? (
            <div className="aspect-video w-full overflow-hidden border border-border-subtle bg-black">
              <iframe
                title={`Tur 3D ${title}`}
                src={sketchfab}
                className="h-full w-full"
                allow="autoplay; fullscreen; xr-spatial-tracking"
                allowFullScreen
              />
            </div>
          ) : (
            <EmptyPanel icon="view_in_ar" text="Tur 3D belum tersedia." />
          ))}

        {/* Peta */}
        {tab === "peta" &&
          (map ? (
            <div className="h-[70vh] w-full overflow-hidden border border-border-subtle">
              <iframe
                title={`Peta ${title}`}
                src={map}
                className="h-full w-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          ) : (
            <EmptyPanel icon="map" text="Koordinat lokasi belum tersedia." />
          ))}

        {/* Video */}
        {tab === "video" &&
          (video ? (
            <div className="aspect-video w-full overflow-hidden border border-border-subtle bg-black">
              <iframe
                title={`Video ${title}`}
                src={video}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <EmptyPanel icon="play_circle" text="Video belum tersedia." />
          ))}
      </main>
    </div>
  );
}
