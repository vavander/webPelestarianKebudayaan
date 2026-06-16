import { MaterialIcon } from "@/components/public/material-icon";
import { getCmsStats, getClickDistribution } from "@/server/queries/stats";
import { listContentActivityLogs } from "@/server/queries/logs";

const numFmt2 = new Intl.NumberFormat("id-ID");

const ENTITY_LABEL: Record<string, string> = {
  CagarBudaya: "Cagar Budaya",
  OPK: "OPK",
  Media: "Galeri",
};

const numFmt = new Intl.NumberFormat("id-ID");
const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

export default async function AdminDashboardPage() {
  const [stats, distribution, logs] = await Promise.all([
    getCmsStats(),
    getClickDistribution(),
    listContentActivityLogs(6),
  ]);
  const totalClicks = distribution.reduce((s, d) => s + d.value, 0);

  const cards = [
    {
      label: "Total Cagar Budaya",
      value: stats.cagarBudaya,
      icon: "castle",
      sub: "Situs, Bangunan, & Kawasan",
    },
    { label: "Total OPK", value: stats.opk, icon: "history_edu", sub: "Objek Pemajuan Kebudayaan" },
    { label: "Total Galeri", value: stats.galeri, icon: "gallery_thumbnail", sub: "Koleksi Digital Aktif" },
    {
      label: "Total Virtual Tour",
      value: stats.virtualTour,
      icon: "vrpano",
      sub: "Pengalaman Imersif (3D)",
    },
  ];

  return (
    <div className="pb-stack-lg">
      {/* Hero */}
      <section className="mb-stack-md mt-12 px-5 md:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-4 h-0.5 w-20 bg-heritage-gold-deep" />
            <h2 className="font-headline-xl text-headline-xl text-primary">
              Ringkasan Dashboard
            </h2>
            <p className="mt-2 max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
              Kelola dan awasi pelestarian kekayaan budaya Wilayah XVII melalui
              pusat kendali digital yang terintegrasi.
            </p>
          </div>
          <button className="border border-transparent bg-primary px-6 py-3 font-label-caps text-label-caps uppercase tracking-widest text-on-primary transition-all hover:border-heritage-gold-deep">
            Unduh Laporan
          </button>
        </div>
      </section>

      {/* Stats (real counts) */}
      <section className="grid grid-cols-1 gap-gutter px-5 md:grid-cols-2 md:px-8 lg:grid-cols-4">
        {cards.map((s) => (
          <div
            key={s.label}
            className="group border border-border-subtle bg-surface-container-lowest p-8 transition-all duration-300 hover:border-heritage-gold-deep"
          >
            <div className="mb-6 flex items-start justify-between">
              <MaterialIcon
                name={s.icon}
                className="text-3xl text-heritage-gold-deep"
              />
            </div>
            <h3 className="mb-2 font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
              {s.label}
            </h3>
            <div className="font-display-lg text-display-lg-mobile text-primary lg:text-[48px]">
              {numFmt.format(s.value)}
            </div>
            <p className="mt-4 font-body-md text-xs text-on-surface-variant">
              {s.sub}
            </p>
          </div>
        ))}
      </section>

      {/* Activity + sidebar */}
      <section className="mt-stack-md grid grid-cols-12 gap-gutter px-5 md:px-8">
        {/* Recent activity (real logs) */}
        <div className="col-span-12 border border-border-subtle bg-surface-container-lowest p-8 shadow-sm lg:col-span-8">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md text-primary">
              Aktivitas Terkini
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border-subtle">
                  {["Tanggal", "Aktivitas", "Jenis Konten", "Status"].map((h) => (
                    <th
                      key={h}
                      className="py-4 font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle">
                {logs.map((a) => (
                  <tr
                    key={a.id}
                    className="group transition-colors hover:bg-surface-container"
                  >
                    <td className="py-5 text-sm text-on-surface-variant">
                      {dateFmt.format(a.createdAt)}
                    </td>
                    <td className="py-5 font-semibold text-primary">
                      {a.description ?? a.actionType}
                    </td>
                    <td className="py-5">
                      <span className="bg-surface-variant px-3 py-1 font-label-caps text-xs text-on-surface-variant">
                        {ENTITY_LABEL[a.entityType ?? ""] ?? a.entityType ?? "Sistem"}
                      </span>
                    </td>
                    <td className="py-5">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-heritage-gold-deep" />
                        <span className="text-sm font-medium">Selesai</span>
                      </div>
                    </td>
                  </tr>
                ))}
                {logs.length === 0 && (
                  <tr>
                    <td
                      colSpan={4}
                      className="py-10 text-center text-on-surface-variant"
                    >
                      Belum ada aktivitas konten. Tambah Cagar Budaya / OPK untuk
                      memulai.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-span-12 flex flex-col gap-gutter lg:col-span-4">
          <div className="relative flex h-64 flex-col justify-end overflow-hidden bg-tertiary p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDcqghdFr8mc6DvcOqOmrK7SVFR5nzWFDge8RflpYkVOMcnxxnhatxZC8UO6RkSjKs3JgJEFk5gGOS8naec1WhwW4l_VXEk-V1qbWqFWTYz-dIYtp8RUTBK9CXPiEppaZoSDdEjHeZx4nW1fZAQpG7fP0ZyVgZuWmMpW3w72EWEhZQ78C6GqKGGH9qvcjxTsdW5eAg-K1rABSa7wzJbGuR-FtAX93FvPo-pHRp_Wo34oRzUC0yr0zw8sbsqS9Zzx5IEfAhnwvfpK8w_"
              alt="Warisan budaya"
              className="absolute inset-0 h-full w-full object-cover opacity-60"
            />
            <div className="relative z-10">
              <div className="mb-4 h-1 w-12 bg-heritage-gold-deep" />
              <h4 className="font-headline-md text-headline-md text-on-tertiary">
                Edukasi Warisan
              </h4>
              <p className="mt-2 text-sm text-on-tertiary/70">
                Dapatkan materi pelatihan kurasi digital terbaru untuk staf
                wilayah.
              </p>
            </div>
          </div>

          <div className="bg-surface-container p-8">
            <div className="mb-1 flex items-baseline justify-between">
              <h4 className="font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                Klik Publik
              </h4>
              <span className="text-xs text-outline">
                {numFmt2.format(totalClicks)} total
              </span>
            </div>
            <p className="mb-6 text-xs text-outline">
              Berdasarkan kunjungan halaman detail oleh publik.
            </p>
            <div className="space-y-6">
              {distribution.map((d) => (
                <div key={d.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium">{d.label}</span>
                    <span className="text-on-surface-variant">
                      {numFmt2.format(d.value)} · {d.pct}%
                    </span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden bg-outline-variant/30">
                    <div
                      className={`h-full ${d.bar}`}
                      style={{ width: `${d.pct}%` }}
                    />
                  </div>
                </div>
              ))}
              {totalClicks === 0 && (
                <p className="text-sm text-on-surface-variant">
                  Belum ada klik publik. Statistik akan terisi saat pengunjung
                  membuka detail Cagar Budaya, OPK, atau Berita.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
