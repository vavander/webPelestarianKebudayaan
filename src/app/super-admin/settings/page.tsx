import { requireSuperUser } from "@/lib/rbac";
import { MaterialIcon } from "@/components/public/material-icon";

const FIELD =
  "w-full border-x-0 border-t-0 border-b border-outline bg-transparent px-0 py-2 font-body-md text-body-md text-primary outline-none transition-all duration-300 focus:border-heritage-gold-deep";
const LABEL =
  "block font-label-caps text-label-caps uppercase text-on-surface-variant mb-2";

const STATUS_BLOCKS = [
  { label: "Terakhir Login", value: "14 Okt 2023, 09:42 WIB", sub: "IP: 182.253.16.42" },
  { label: "Versi Sistem", value: "v4.2.1-Heritage", sub: "Status: Stable Build" },
  { label: "Notifikasi Aktif", value: "3 Alert Kritikal", sub: "Membutuhkan Audit Trail" },
];

export default async function SettingsPage() {
  const user = await requireSuperUser();

  return (
    <div className="max-w-7xl p-margin-mobile md:p-margin-tablet lg:p-10">
      {/* Hero */}
      <section className="mb-16">
        <div className="mb-6 h-[2px] w-20 bg-heritage-gold-deep" />
        <h2 className="mb-4 font-headline-xl text-headline-xl">
          Pengaturan Sistem
        </h2>
        <p className="max-w-2xl font-body-lg text-body-lg text-on-surface-variant">
          Kelola informasi profil dan keamanan akun Super User Anda. Perubahan
          akan segera diterapkan pada sesi saat ini.
        </p>
      </section>

      {/* Bento grid */}
      <div className="grid grid-cols-12 items-start gap-8">
        {/* Profile information */}
        <div className="col-span-12 border border-border-subtle bg-white p-10 shadow-sm lg:col-span-7">
          <div className="mb-8 flex items-center justify-between">
            <h3 className="font-headline-md text-headline-md">
              Informasi Profil
            </h3>
            <MaterialIcon
              name="person"
              className="text-heritage-gold-deep"
              filled
            />
          </div>
          <form className="space-y-10">
            <div>
              <label className={LABEL}>Nama Lengkap</label>
              <input
                type="text"
                defaultValue={user.fullName}
                placeholder="Masukkan nama lengkap"
                className={FIELD}
              />
            </div>
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
              <div>
                <label className={LABEL}>Alamat Email</label>
                <input
                  type="email"
                  defaultValue={user.email ?? ""}
                  placeholder="email@example.com"
                  className={FIELD}
                />
              </div>
              <div>
                <label className={LABEL}>Nomor Telepon</label>
                <input
                  type="tel"
                  defaultValue="+62 811 2345 6789"
                  placeholder="+62 ..."
                  className={FIELD}
                />
              </div>
            </div>
            <div className="pt-4">
              <button
                type="button"
                className="border border-primary bg-primary px-10 py-4 font-label-caps text-label-caps tracking-widest text-on-primary transition-all duration-300 hover:border-heritage-gold-deep hover:bg-heritage-gold-deep active:scale-95"
              >
                SIMPAN PERUBAHAN
              </button>
            </div>
          </form>
        </div>

        {/* Right column */}
        <div className="col-span-12 space-y-8 lg:col-span-5">
          {/* Avatar card */}
          <div className="flex flex-col items-center bg-primary p-8 text-center">
            <div className="group relative mb-6 flex h-32 w-32 items-center justify-center rounded-full border-2 border-heritage-gold-deep bg-surface-container-highest text-3xl font-bold text-primary">
              {user.fullName
                .split(" ")
                .slice(0, 2)
                .map((p) => p[0]?.toUpperCase())
                .join("")}
            </div>
            <h4 className="mb-1 font-headline-md text-headline-md text-white">
              {user.fullName}
            </h4>
            <p className="mb-4 font-label-caps text-[10px] uppercase tracking-widest text-heritage-gold-deep">
              Super User ID: 17-001-ADMIN
            </p>
            <div className="mb-4 h-px w-full bg-white/10" />
            <p className="text-xs italic text-on-primary-container">
              &ldquo;Melestarikan budaya melalui pengawasan teknologi yang
              presisi.&rdquo;
            </p>
          </div>

          {/* Security card */}
          <div className="border border-border-subtle bg-white p-8 shadow-sm">
            <div className="mb-8 flex items-center gap-3">
              <MaterialIcon name="security" className="text-heritage-gold-deep" />
              <h3 className="font-headline-md text-headline-md">Keamanan</h3>
            </div>
            <div className="space-y-8">
              <div className="flex items-center justify-between border-b border-border-subtle py-4">
                <div>
                  <p className="mb-1 font-body-md font-bold">
                    Two-Factor Authentication
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Tambahkan lapisan keamanan ekstra pada akun Anda.
                  </p>
                </div>
                <label className="inline-flex cursor-pointer items-center">
                  <input type="checkbox" defaultChecked className="peer sr-only" />
                  <div className="relative h-6 w-11 rounded-full bg-surface-container-highest after:absolute after:start-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:border after:border-gray-300 after:bg-white after:transition-all after:content-[''] peer-checked:bg-heritage-gold-deep peer-checked:after:translate-x-full peer-checked:after:border-white" />
                </label>
              </div>
              <div className="space-y-6">
                <h4 className="font-label-caps text-label-caps uppercase text-on-surface-variant">
                  Ganti Kata Sandi
                </h4>
                <input
                  type="password"
                  placeholder="Kata Sandi Saat Ini"
                  className={FIELD}
                />
                <input
                  type="password"
                  placeholder="Kata Sandi Baru"
                  className={FIELD}
                />
                <button
                  type="button"
                  className="w-full border border-primary py-3 font-label-caps text-label-caps tracking-widest transition-all duration-300 hover:bg-primary hover:text-on-primary"
                >
                  PERBARUI KATA SANDI
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* System status */}
      <section className="mt-stack-lg grid grid-cols-1 gap-8 md:grid-cols-3">
        {STATUS_BLOCKS.map((b) => (
          <div
            key={b.label}
            className="border-l-2 border-heritage-gold-deep bg-section-alt p-8"
          >
            <span className="mb-2 block font-label-caps text-[10px] uppercase text-on-surface-variant">
              {b.label}
            </span>
            <p className="font-body-md text-body-md font-bold">{b.value}</p>
            <p className="mt-1 text-xs text-on-surface-variant">{b.sub}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
