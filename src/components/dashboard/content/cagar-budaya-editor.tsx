import { MaterialIcon } from "@/components/public/material-icon";

const LABEL = "font-label-caps text-label-caps text-on-surface-variant block mb-2";
const UNDERLINE =
  "w-full border-b border-border-subtle bg-transparent py-2 outline-none transition-colors focus:border-heritage-gold-deep";

const NAV = [
  { href: "#informasi-dasar", label: "1. Informasi Dasar" },
  { href: "#hero-section", label: "2. Hero Section" },
  { href: "#lokasi", label: "3. Lokasi" },
  { href: "#deskripsi", label: "4. Deskripsi" },
  { href: "#media", label: "5. Media & 3D Tour" },
  { href: "#galeri", label: "6. Galeri Foto" },
];

const GALLERY = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuD00yjoa9S2OXP1sWfYmNx_avFEQf7TVGlm042IkJt-x1-ym_tWfsZyJiwOQVBBTY7WPWUmtJx-HUx6CdMJh_Jremj9nH8skbIlAk4svqC-qjPJIygxGdGFe2HatL8GrOxv4jmME-HrRaNgEfdM50GW9oUyS95hM8Nok59rcKghPgky1ApnwTU2XpW_flVhWwum-yfSuxLmg7arBL_oM7g63xSBe9vVcw4ofpBgmrIhzvZPF07qmG5tvMJQ-CGFFAE-jeKeAx3VHw10",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCZrX-H27PTUARmwjsEY8_-jWcCpkkvN_6fqbnfvaYscDGu_PVvlc2QrrR_cS7h8LBX2WLTNjcRKyIsmdw-Wh3EGZ7hw4Sa4Ke8Eaj_OgaYvOOjwAKtxDmUcLZZ0h6EEmL3ccRICzM0JnT-rwjPlwmOw4VH3tdn6-2NFIOmb6beVSaelWetxAfwLlBZHKC-seNX9LAtmiDXTijv-TQFeTXlP3Oz38kHRERfYw8eTPT7S0IsA3SdnuuEgPTdLNmiMf-aV9bqxBuwKdfz",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuBAxz87GhQ2w2vUs0VyFAMTf3uJdKFNClgBBVvCOpbX0EwAkovDrMUplhvSSD3lzY8dL37W5YgzVsrgeotJ_VVe-YVxLwpuLc1wcJHo9OgVEGYtDhc_Noq7-YCxwuK-LFEO8IE-PPrqi_UqoNlZnctZiogQ7UvwoYHLHN7AkGwkYzy-9U9PxGVgC0L_t3G7GO8-GfzcsDIsOHhkRj_FsvCPe0cDq2KIwKIk0fJ93KNOWWVeDadLC16K30XrfAo97IQxcl2y7USZnw5W",
];

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <div className="h-px flex-grow bg-border-subtle" />
      <h2 className="whitespace-nowrap font-headline-md text-headline-md">
        {children}
      </h2>
    </div>
  );
}

export function CagarBudayaEditor({
  mode,
  entity = "Cagar Budaya",
}: {
  mode: "new" | "edit";
  entity?: string;
}) {
  const isEdit = mode === "edit";

  return (
    <div className="p-margin-mobile md:p-margin-tablet lg:p-10">
      {/* Header */}
      <header className="mb-12 border-l-4 border-heritage-gold-deep pl-6">
        <h1 className="mb-2 font-headline-xl text-headline-xl text-on-surface">
          {isEdit ? `Editor ${entity}` : `Tambah ${entity}`}
        </h1>
        <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
          Arsipkan dan lestarikan warisan budaya Indonesia dengan detail yang
          presisi melalui antarmuka kurasi digital kami.
        </p>
      </header>

      <form className="grid grid-cols-12 gap-gutter">
        {/* Anchor sidebar */}
        <aside className="col-span-12 h-fit space-y-4 lg:sticky lg:top-24 lg:col-span-3">
          <nav className="flex flex-col gap-2">
            {NAV.map((n, i) => (
              <a
                key={n.href}
                href={n.href}
                className={`p-3 transition-all ${
                  i === 0
                    ? "border-l border-heritage-gold-deep bg-surface-container-low font-bold text-secondary"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-secondary"
                }`}
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="mt-8 rounded-lg border border-border-subtle bg-surface-container p-6">
            <span className="mb-4 block font-label-caps text-label-caps text-on-secondary-fixed-variant">
              STATUS PENERBITAN
            </span>
            <div className="mb-6 flex items-center gap-3">
              <div className="h-3 w-3 animate-pulse rounded-full bg-amber-500" />
              <span className="font-medium">
                {isEdit ? "Draf Disimpan" : "Belum Disimpan"}
              </span>
            </div>
            <div className="flex flex-col gap-3">
              <button
                type="button"
                className="w-full bg-primary px-6 py-3 font-semibold text-on-primary transition-colors hover:bg-secondary"
              >
                Publikasikan
              </button>
              <button
                type="button"
                className="w-full border border-primary px-6 py-3 font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
              >
                Simpan Draf
              </button>
              <button
                type="button"
                className="w-full py-2 text-center text-sm font-medium text-error hover:underline"
              >
                Batalkan Perubahan
              </button>
            </div>
          </div>
        </aside>

        {/* Form canvas */}
        <div className="col-span-12 space-y-16 lg:col-span-9">
          {/* 1. Informasi Dasar */}
          <section className="scroll-mt-24" id="informasi-dasar">
            <SectionHeading>01. Informasi Dasar</SectionHeading>
            <div className="grid grid-cols-2 gap-8">
              <div className="col-span-2">
                <label className={LABEL}>NAMA CAGAR BUDAYA</label>
                <input
                  type="text"
                  defaultValue={isEdit ? "Candi Borobudur" : ""}
                  placeholder="Masukkan nama resmi cagar budaya..."
                  className="w-full border-b-2 border-border-subtle bg-transparent py-4 font-headline-md text-headline-md outline-none transition-colors focus:border-heritage-gold-deep"
                />
              </div>
              <div className="col-span-2">
                <label className={LABEL}>URL SLUG (AUTO-GENERATED)</label>
                <div className="flex items-center gap-2 border-b border-border-subtle py-2 text-on-surface-variant">
                  <span className="text-sm">
                    bpk17.kemdikbud.go.id/cagar-budaya/
                  </span>
                  <input
                    type="text"
                    defaultValue={isEdit ? "candi-borobudur" : ""}
                    placeholder="nama-cagar-budaya"
                    className="flex-grow bg-transparent outline-none"
                  />
                </div>
              </div>
              <div>
                <label className={LABEL}>PROVINSI</label>
                <select className={`${UNDERLINE} cursor-pointer`}>
                  <option>Jawa Tengah</option>
                  <option>D.I. Yogyakarta</option>
                  <option>Jawa Timur</option>
                  <option>Gorontalo</option>
                </select>
              </div>
              <div>
                <label className={LABEL}>KABUPATEN / KOTA</label>
                <select className={`${UNDERLINE} cursor-pointer`}>
                  <option>Magelang</option>
                  <option>Sleman</option>
                  <option>Bantul</option>
                  <option>Kota Gorontalo</option>
                </select>
              </div>
            </div>
          </section>

          {/* 2. Hero Section */}
          <section className="scroll-mt-24" id="hero-section">
            <SectionHeading>02. Hero Section</SectionHeading>
            <div className="group relative flex aspect-video cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border-2 border-dashed border-outline-variant transition-all hover:border-heritage-gold-deep">
              <div className="p-12 text-center transition-transform duration-500 group-hover:scale-105">
                <MaterialIcon
                  name="add_photo_alternate"
                  className="mb-4 text-5xl text-on-surface-variant"
                />
                <p className="mb-2 font-body-lg font-medium">
                  Drag &amp; Drop Background Hero
                </p>
                <p className="text-sm text-on-surface-variant">
                  Rekomendasi ukuran: 1920x1080px (Maks. 5MB)
                </p>
              </div>
            </div>
          </section>

          {/* 3. Lokasi */}
          <section className="scroll-mt-24" id="lokasi">
            <SectionHeading>03. Lokasi</SectionHeading>
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 space-y-6 md:col-span-4">
                <div>
                  <label className={LABEL}>LATITUDE</label>
                  <input
                    type="text"
                    defaultValue={isEdit ? "-7.607870" : ""}
                    placeholder="-7.607870"
                    className={UNDERLINE}
                  />
                </div>
                <div>
                  <label className={LABEL}>LONGITUDE</label>
                  <input
                    type="text"
                    defaultValue={isEdit ? "110.203750" : ""}
                    placeholder="110.203750"
                    className={UNDERLINE}
                  />
                </div>
                <div>
                  <label className={LABEL}>GOOGLE MAPS URL</label>
                  <input
                    type="text"
                    placeholder="Paste link maps di sini..."
                    className={UNDERLINE}
                  />
                </div>
              </div>
              <div className="col-span-12 md:col-span-8">
                <div className="flex h-full min-h-[300px] items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-container-high">
                  <div className="text-center">
                    <MaterialIcon
                      name="map"
                      className="mb-2 text-4xl text-on-surface-variant"
                    />
                    <p className="text-sm font-medium">Map Preview</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Deskripsi */}
          <section className="scroll-mt-24" id="deskripsi">
            <SectionHeading>04. Penjelasan Cagar Budaya</SectionHeading>
            <div className="overflow-hidden rounded-lg border border-border-subtle bg-white">
              <div className="flex items-center gap-1 overflow-x-auto border-b border-border-subtle bg-surface-container-low p-2">
                {[
                  "format_bold",
                  "format_italic",
                  "format_list_bulleted",
                  "format_list_numbered",
                  "link",
                  "image",
                  "format_quote",
                ].map((ic) => (
                  <button
                    key={ic}
                    type="button"
                    className="rounded p-2 hover:bg-surface-container-high"
                  >
                    <MaterialIcon name={ic} />
                  </button>
                ))}
              </div>
              <textarea
                rows={8}
                placeholder="Tuliskan narasi sejarah dan detail penting cagar budaya..."
                className="w-full resize-none p-8 font-body-lg text-body-lg leading-relaxed outline-none"
              />
            </div>
          </section>

          {/* 5. Media & 3D Tour */}
          <section className="scroll-mt-24" id="media">
            <SectionHeading>05. Media &amp; 3D Tour</SectionHeading>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="space-y-4">
                <label className="block font-label-caps text-label-caps text-on-surface-variant">
                  YOUTUBE VIDEO URL
                </label>
                <div className="relative flex aspect-video flex-col justify-end overflow-hidden rounded-lg border border-border-subtle bg-surface-container-high p-4">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <MaterialIcon
                      name="play_circle"
                      filled
                      className="text-6xl text-outline"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="https://youtube.com/watch?v=..."
                    className="relative border-b border-outline/40 bg-transparent py-1 text-sm outline-none focus:border-heritage-gold-deep"
                  />
                </div>
              </div>
              <div className="space-y-4">
                <label className="block font-label-caps text-label-caps text-on-surface-variant">
                  SKETCHFAB 3D MODEL ID
                </label>
                <div className="relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-lg border border-border-subtle bg-surface-container-high">
                  <div className="p-6 text-center">
                    <MaterialIcon
                      name="view_in_ar"
                      className="mb-2 text-4xl text-on-surface-variant"
                    />
                    <p className="text-sm font-medium">3D Viewer Preview</p>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 border-t border-border-subtle bg-surface-container/90 p-4">
                    <input
                      type="text"
                      placeholder="Contoh: a89d2c6..."
                      className="w-full border-b border-on-surface/30 bg-transparent py-1 text-sm outline-none focus:border-heritage-gold-deep"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 6. Galeri Foto */}
          <section className="scroll-mt-24" id="galeri">
            <SectionHeading>06. Galeri Foto</SectionHeading>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="order-last flex aspect-square cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-outline-variant bg-surface-container transition-all hover:border-heritage-gold-deep">
                <MaterialIcon name="add_circle" className="mb-2 text-3xl" />
                <span className="text-xs font-bold uppercase tracking-tighter">
                  Tambah Foto
                </span>
              </div>
              {GALLERY.map((src, i) => (
                <div
                  key={i}
                  className="group relative aspect-square overflow-hidden rounded-lg border border-border-subtle"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src}
                    alt={`Galeri ${i + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 flex items-center justify-center gap-2 bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                    <button
                      type="button"
                      className="rounded-full bg-white p-2"
                    >
                      <MaterialIcon name="drag_indicator" className="text-sm" />
                    </button>
                    <button
                      type="button"
                      className="rounded-full bg-error p-2 text-white"
                    >
                      <MaterialIcon name="delete" className="text-sm" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </form>
    </div>
  );
}
