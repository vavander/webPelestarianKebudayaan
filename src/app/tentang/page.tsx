import { Navbar } from "@/components/public/navbar";
import { Footer } from "@/components/public/footer";
import { MaterialIcon } from "@/components/public/material-icon";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

const MISI = [
  "Melaksanakan pelindungan, pengembangan, dan pemanfaatan cagar budaya secara berkelanjutan.",
  "Mendorong pemajuan Objek Pemajuan Kebudayaan (OPK) bersama masyarakat.",
  "Membangun arsip digital warisan budaya yang mudah diakses publik.",
  "Meningkatkan kesadaran dan partisipasi masyarakat dalam pelestarian budaya.",
];

const TUGAS = [
  { icon: "account_balance", title: "Pelindungan", desc: "Registrasi, pemeliharaan, dan pengamanan cagar budaya." },
  { icon: "auto_stories", title: "Dokumentasi", desc: "Pencatatan dan digitalisasi data warisan budaya." },
  { icon: "diversity_3", title: "Pemajuan OPK", desc: "Pembinaan objek pemajuan kebudayaan daerah." },
  { icon: "groups", title: "Edukasi Publik", desc: "Sosialisasi dan pelibatan masyarakat luas." },
];

export default async function TentangPage() {
  const [cbCount, opkCount, newsCount] = await Promise.all([
    prisma.cagarBudaya.count({ where: { status: "PUBLISHED" } }),
    prisma.oPK.count({ where: { status: "PUBLISHED" } }),
    prisma.news.count({ where: { status: "PUBLISHED" } }),
  ]);

  const stats = [
    { label: "Cagar Budaya", value: cbCount },
    { label: "Objek Pemajuan Kebudayaan", value: opkCount },
    { label: "Berita Dipublikasikan", value: newsCount },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-16">
        {/* Hero */}
        <header className="bg-[#0F0F0F] px-margin-mobile py-16 text-white lg:px-margin-desktop">
          <div className="mx-auto max-w-container-max">
            <div className="mb-3 h-[2px] w-16 bg-heritage-gold-deep" />
            <h1 className="font-serif text-[34px] font-semibold sm:text-headline-xl">
              Tentang Kami
            </h1>
            <p className="mt-3 max-w-2xl text-white/70">
              Kantor Pelestarian Kebudayaan Gorontalo — menjaga, mendokumentasi,
              dan memajukan warisan budaya untuk generasi mendatang.
            </p>
          </div>
        </header>

        {/* Profil */}
        <section className="mx-auto max-w-container-max px-margin-mobile py-stack-md lg:px-margin-desktop">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
            <div className="aspect-[4/3] overflow-hidden border border-border-subtle bg-surface-dim">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://picsum.photos/seed/tentang-profil/900/700"
                alt="Profil lembaga"
                className="h-full w-full object-cover"
              />
            </div>
            <div>
              <div className="mb-4 h-[2px] w-12 bg-heritage-gold-deep" />
              <h2 className="mb-4 font-serif text-headline-lg text-[#1a1c1c]">
                Profil Lembaga
              </h2>
              <div className="space-y-4 font-body-lg text-body-md leading-relaxed text-on-surface-variant">
                <p>
                  Kantor Pelestarian Kebudayaan Gorontalo adalah lembaga yang
                  bertugas melaksanakan pelestarian cagar budaya serta pemajuan
                  objek kebudayaan di wilayah Gorontalo. Kami hadir untuk
                  memastikan kekayaan budaya daerah terjaga, terdokumentasi, dan
                  dapat dinikmati publik secara luas.
                </p>
                <p>
                  Melalui pendekatan digital, kami membangun arsip warisan
                  budaya yang transparan dan mudah diakses — menghubungkan
                  sejarah dengan masyarakat masa kini.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Statistik */}
        <section className="bg-section-alt">
          <div className="mx-auto grid max-w-container-max grid-cols-1 gap-px bg-border-subtle px-margin-mobile py-stack-md sm:grid-cols-3 lg:px-margin-desktop">
            {stats.map((s) => (
              <div key={s.label} className="bg-section-alt px-6 py-8 text-center">
                <div className="font-serif text-[44px] font-bold text-heritage-gold-deep">
                  {s.value}
                </div>
                <div className="mt-2 font-label-caps text-label-caps uppercase tracking-widest text-on-surface-variant">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Visi & Misi */}
        <section className="mx-auto max-w-container-max px-margin-mobile py-stack-md lg:px-margin-desktop">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="border-t-2 border-heritage-gold-deep bg-white p-8 shadow-sm">
              <h3 className="mb-4 font-label-caps text-label-caps uppercase tracking-widest text-heritage-gold-deep">
                Visi
              </h3>
              <p className="font-serif text-2xl leading-snug text-[#1a1c1c]">
                Terwujudnya pelestarian kebudayaan Gorontalo yang lestari,
                berkelanjutan, dan berdaya guna bagi masyarakat.
              </p>
            </div>
            <div className="border-t-2 border-heritage-gold-deep bg-white p-8 shadow-sm">
              <h3 className="mb-4 font-label-caps text-label-caps uppercase tracking-widest text-heritage-gold-deep">
                Misi
              </h3>
              <ul className="space-y-3">
                {MISI.map((m) => (
                  <li key={m} className="flex gap-3 text-on-surface-variant">
                    <MaterialIcon
                      name="check_circle"
                      className="shrink-0 text-heritage-gold-deep"
                    />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Tugas & Fungsi */}
        <section className="mx-auto max-w-container-max px-margin-mobile pb-stack-lg lg:px-margin-desktop">
          <div className="mb-8">
            <div className="mb-3 h-[2px] w-12 bg-heritage-gold-deep" />
            <h2 className="font-serif text-headline-lg text-[#1a1c1c]">
              Tugas &amp; Fungsi
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TUGAS.map((t) => (
              <div
                key={t.title}
                className="border border-border-subtle bg-white p-6 transition-colors hover:border-heritage-gold-deep"
              >
                <MaterialIcon
                  name={t.icon}
                  className="text-3xl text-heritage-gold-deep"
                  filled
                />
                <h3 className="mt-4 font-serif text-xl text-[#1a1c1c]">
                  {t.title}
                </h3>
                <p className="mt-2 text-sm text-on-surface-variant">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
