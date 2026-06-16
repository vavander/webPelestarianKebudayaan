import { MaterialIcon } from "@/components/public/material-icon";
import { getSuperAdminStats } from "@/server/queries/stats";
import { listActivityLogs } from "@/server/queries/logs";

const numFmt = new Intl.NumberFormat("id-ID");
const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});
const timeFmt = new Intl.DateTimeFormat("id-ID", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

const DENIED = new Set<string>(["DELETE_ADMIN", "DELETE_CAGAR_BUDAYA", "DELETE_OPK"]);

function initials(name: string) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export default async function SuperAdminDashboardPage() {
  const [stats, logs] = await Promise.all([
    getSuperAdminStats(),
    listActivityLogs(5),
  ]);

  const cards = [
    { label: "Total Admin", value: stats.totalAdmin, icon: "group", filled: true, sub: "Akun administrator aktif" },
    { label: "Akun Baru", value: stats.akunBaru, icon: "person_add", sub: "Dibuat bulan ini" },
    { label: "Aktivitas Login", value: stats.loginCount, icon: "login", sub: "Total sesi login tercatat" },
    { label: "Total Aktivitas", value: stats.totalLog, icon: "dynamic_feed", sub: "Seluruh entri log" },
  ];

  return (
    <div className="max-w-7xl p-margin-mobile md:p-margin-tablet lg:p-10">
      {/* Stats (real) */}
      <section className="mb-stack-md grid grid-cols-1 gap-gutter sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((s) => (
          <div
            key={s.label}
            className="border border-border-subtle bg-white p-6 transition-all duration-300 hover:border-heritage-gold-deep"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-label-caps text-label-caps uppercase text-outline">
                {s.label}
              </span>
              <MaterialIcon name={s.icon} className="text-heritage-gold-deep" filled={s.filled} />
            </div>
            <p className="font-headline-lg text-headline-lg text-primary">
              {numFmt.format(s.value)}
            </p>
            <p className="mt-2 text-[12px] text-on-surface-variant">{s.sub}</p>
          </div>
        ))}
      </section>

      {/* Activity table (real logs) */}
      <section className="border border-border-subtle bg-white">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle px-8 py-6">
          <div className="flex items-center space-x-2">
            <div className="h-6 w-1 bg-heritage-gold-deep" />
            <h2 className="font-headline-md text-headline-md text-primary">
              Aktivitas Terkini
            </h2>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="bg-section-alt font-label-caps text-label-caps uppercase text-outline">
                <th className="px-8 py-4 font-semibold tracking-wider">Waktu &amp; Tanggal</th>
                <th className="px-8 py-4 font-semibold tracking-wider">Tindakan</th>
                <th className="px-8 py-4 font-semibold tracking-wider">Pelaku</th>
                <th className="px-8 py-4 font-semibold tracking-wider">Keterangan</th>
                <th className="px-8 py-4 text-right font-semibold tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {logs.map((log) => (
                <tr key={log.id} className="transition-colors hover:bg-surface-container-low">
                  <td className="px-8 py-5">
                    <div className="font-medium text-primary">
                      {dateFmt.format(log.createdAt)}
                    </div>
                    <div className="text-xs text-outline">
                      {timeFmt.format(log.createdAt)} WIB
                    </div>
                  </td>
                  <td className="px-8 py-5">
                    <span
                      className={`rounded px-2 py-1 text-xs font-semibold ${
                        DENIED.has(log.actionType)
                          ? "bg-error-container text-on-error-container"
                          : "bg-surface-container text-on-surface"
                      }`}
                    >
                      {log.actionType}
                    </span>
                  </td>
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-[10px] text-white">
                        {initials(log.user.fullName)}
                      </div>
                      <span className="text-primary">{log.user.fullName}</span>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-outline">{log.description ?? "-"}</td>
                  <td className="px-8 py-5 text-right">
                    <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                      Berhasil
                    </span>
                  </td>
                </tr>
              ))}
              {logs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-8 py-10 text-center text-on-surface-variant">
                    Belum ada aktivitas tercatat.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between border-t border-border-subtle bg-section-alt/50 px-8 py-6">
          <span className="text-xs font-medium uppercase tracking-wider text-outline">
            Menampilkan {logs.length} aktivitas terbaru dari {numFmt.format(stats.totalLog)} total
          </span>
        </div>
      </section>

      {/* Immersive visual */}
      <section className="group relative mt-stack-lg h-[300px] overflow-hidden border border-border-subtle">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRGlLe9cXRzuDDCwm3YkT0lMyVGqixGSutaFciuYeul4N7YpHX3iL57s7dZjwo-TAMN8Ol5rw2N_uyDLObDdAZ3yRhd66KNvrOxYo9nU65DnGSImlyJFCV7bS1jIKEnp0g1AjplkQsFUZf7cvwGqk3xQo7saqJTaTGy9u3vzPFsgWu6we-fpbeJYYR6mOMkdYdi6iFFS5Y8Jy4HB-yukIXgQOtQB1BpdatHGuerrMowx1OqQFtKZJrjHrc9EqL3XTmId3d4xSzbGCF"
          alt="Galeri warisan"
          className="h-full w-full object-cover transition-transform duration-[20s] group-hover:scale-110"
        />
        <div className="absolute inset-0 flex items-center bg-gradient-to-r from-primary/90 to-transparent px-6 md:px-12">
          <div className="max-w-md">
            <div className="mb-4 h-[2px] w-12 bg-heritage-gold-deep" />
            <h3 className="mb-4 font-headline-lg text-headline-lg text-white">
              Integritas Data Warisan Budaya
            </h3>
            <p className="mb-6 text-body-md leading-relaxed text-on-tertiary/80">
              Pastikan setiap entri log ditinjau secara berkala untuk menjaga
              akuntabilitas dalam pengelolaan cagar budaya Wilayah XVII.
            </p>
            <button className="bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-primary transition-all duration-300 hover:bg-heritage-gold-deep hover:text-white">
              Unduh Laporan Tahunan
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
