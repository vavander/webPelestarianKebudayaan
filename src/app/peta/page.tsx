import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { MapView } from "@/components/public/map-view";
import type { MapMarker } from "@/components/public/heritage-map";
import { listPublishedCagarBudaya } from "@/server/queries/cagar-budaya";
import { listPublishedOpk } from "@/server/queries/opk";

export const dynamic = "force-dynamic";

export default async function PetaPage() {
  const [cb, opk] = await Promise.all([
    listPublishedCagarBudaya(500),
    listPublishedOpk(500),
  ]);

  const markers: MapMarker[] = [
    ...cb
      .filter((c) => c.latitude != null && c.longitude != null)
      .map((c) => ({
        id: c.id,
        title: c.title,
        label: "Cagar Budaya",
        type: "cagar-budaya" as const,
        lat: c.latitude as number,
        lng: c.longitude as number,
        href: `/cagar-budaya/${c.slug}`,
      })),
    ...opk
      .filter((o) => o.latitude != null && o.longitude != null)
      .map((o) => ({
        id: o.id,
        title: o.title,
        label: o.category || "OPK",
        type: "opk" as const,
        lat: o.latitude as number,
        lng: o.longitude as number,
        href: `/opk/${o.slug}`,
      })),
  ];

  return (
    <>
      <Navbar />
      <main className="pt-16">
        <header className="bg-[#0F0F0F] px-margin-mobile py-10 text-white lg:px-margin-desktop">
          <div className="mx-auto flex max-w-container-max flex-wrap items-end justify-between gap-4">
            <div>
              <div className="mb-3 h-[2px] w-16 bg-heritage-gold-deep" />
              <h1 className="font-serif text-[30px] font-semibold sm:text-headline-xl">
                Peta Warisan
              </h1>
              <p className="mt-2 max-w-2xl text-white/70">
                Sebaran Cagar Budaya &amp; OPK. Klik titik untuk melihat detail.
              </p>
            </div>
            <div className="flex gap-5 text-sm text-white/80">
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-heritage-gold-deep" />
                Cagar Budaya
              </span>
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#0F0F0F] ring-1 ring-white/60" />
                OPK
              </span>
            </div>
          </div>
        </header>

        <div className="h-[72vh] w-full">
          {markers.length > 0 ? (
            <MapView markers={markers} />
          ) : (
            <div className="flex h-full items-center justify-center bg-surface-container px-6 text-center text-on-surface-variant">
              Belum ada Cagar Budaya / OPK dengan koordinat. Isi Latitude &amp;
              Longitude saat menambah konten agar muncul di peta.
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
