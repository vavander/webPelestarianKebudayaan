import { MaterialIcon } from "@/components/public/material-icon";
import { listActivityLogs, countActivityLogs } from "@/server/queries/logs";

const FILTER_BOX =
  "flex items-center gap-2 border-b border-outline p-2 transition-all focus-within:border-heritage-gold-deep";
const SELECT = "w-full appearance-none bg-transparent text-body-md outline-none";

const dateFmt = new Intl.DateTimeFormat("id-ID", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

// Actions considered failures/denied for the Status column.
const DENIED = new Set<string>(["DELETE_ADMIN", "DELETE_CAGAR_BUDAYA", "DELETE_OPK"]);

export default async function LogsPage() {
  const [logs, total] = await Promise.all([
    listActivityLogs(50),
    countActivityLogs(),
  ]);

  return (
    <div className="p-margin-mobile md:p-margin-tablet lg:p-10">
      {/* Header */}
      <div className="mb-stack-md flex flex-col justify-between gap-gutter border-l-4 border-heritage-gold-deep pl-6 md:flex-row md:items-end">
        <div>
          <span className="mb-2 block font-label-caps text-label-caps uppercase tracking-widest text-secondary">
            Administrasi Keamanan
          </span>
          <h1 className="font-headline-xl text-headline-xl text-primary">
            Aktivitas Sistem
          </h1>
        </div>
        <div className="flex gap-4">
          <button
            type="button"
            className="flex items-center gap-2 border border-primary bg-transparent px-6 py-2 font-nav-link text-nav-link text-primary transition-all hover:bg-primary hover:text-white"
          >
            <MaterialIcon name="download" className="text-sm" />
            CSV
          </button>
          <button
            type="button"
            className="flex items-center gap-2 bg-primary px-6 py-2 font-nav-link text-nav-link text-white transition-all hover:bg-secondary"
          >
            <MaterialIcon name="table_view" className="text-sm" />
            Excel
          </button>
        </div>
      </div>

      {/* Filters (visual) */}
      <section className="mb-gutter border border-border-subtle bg-surface-container-lowest p-6 shadow-sm">
        <div className="grid grid-cols-1 items-end gap-gutter md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant">
              Rentang Tanggal
            </label>
            <div className={FILTER_BOX}>
              <MaterialIcon
                name="calendar_today"
                className="text-sm text-on-surface-variant"
              />
              <input
                type="text"
                placeholder="01 Jan 2024 - 31 Jan 2024"
                className="w-full bg-transparent text-body-md outline-none"
              />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant">
              Pengguna
            </label>
            <div className={FILTER_BOX}>
              <MaterialIcon
                name="person"
                className="text-sm text-on-surface-variant"
              />
              <select className={SELECT} defaultValue="">
                <option value="">Semua Pengguna</option>
                <option>Super User</option>
                <option>Administrator</option>
              </select>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-label-caps text-label-caps text-on-surface-variant">
              Jenis Tindakan
            </label>
            <div className={FILTER_BOX}>
              <MaterialIcon
                name="category"
                className="text-sm text-on-surface-variant"
              />
              <select className={SELECT} defaultValue="">
                <option value="">Semua Tindakan</option>
                <option>LOGIN</option>
                <option>LOGOUT</option>
                <option>CREATE_ADMIN</option>
                <option>DELETE_ADMIN</option>
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="flex-1 border border-secondary py-3 font-label-caps text-label-caps text-secondary transition-all hover:bg-secondary hover:text-white"
            >
              Reset
            </button>
            <button
              type="button"
              className="flex-1 bg-secondary py-3 font-label-caps text-label-caps text-white transition-all hover:bg-heritage-gold-deep"
            >
              Terapkan
            </button>
          </div>
        </div>
      </section>

      {/* Table */}
      <section className="overflow-x-auto border border-border-subtle bg-white">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-border-subtle bg-section-alt">
              {[
                "Timestamp",
                "Pengguna",
                "Peran",
                "Tindakan",
                "Deskripsi",
                "IP Address",
                "Status",
              ].map((h) => (
                <th
                  key={h}
                  className="px-6 py-4 font-label-caps text-label-caps uppercase text-on-surface-variant"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {logs.map((log) => {
              const denied = DENIED.has(log.actionType);
              const role =
                log.user.role === "SUPER_USER" ? "Super User" : "Administrator";
              return (
                <tr
                  key={log.id}
                  className="group transition-colors hover:bg-surface-container-low"
                >
                  <td className="whitespace-nowrap px-6 py-4 text-body-md font-medium text-primary">
                    {dateFmt.format(log.createdAt)} WIB
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-body-md">
                    {log.user.fullName}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-tighter ${
                        log.user.role === "SUPER_USER"
                          ? "bg-primary-container text-on-primary-container"
                          : "bg-surface-container-highest text-on-surface-variant"
                      }`}
                    >
                      {role}
                    </span>
                  </td>
                  <td
                    className={`whitespace-nowrap px-6 py-4 font-semibold ${
                      denied ? "text-error" : "text-secondary"
                    }`}
                  >
                    {log.actionType}
                  </td>
                  <td className="px-6 py-4 text-body-md text-on-surface-variant">
                    {log.description ?? "-"}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 font-mono text-xs">
                    {log.ipAddress ?? "-"}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4">
                    <span className="flex items-center gap-1.5 font-semibold text-secondary">
                      <span className="h-2 w-2 rounded-full bg-secondary" />
                      Berhasil
                    </span>
                  </td>
                </tr>
              );
            })}
            {logs.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-10 text-center text-on-surface-variant"
                >
                  Belum ada aktivitas tercatat.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>

      {/* Pagination summary */}
      <div className="mt-8 flex items-center justify-between">
        <p className="text-body-md text-on-surface-variant">
          Menampilkan {logs.length} dari {total} aktivitas
        </p>
      </div>
    </div>
  );
}
