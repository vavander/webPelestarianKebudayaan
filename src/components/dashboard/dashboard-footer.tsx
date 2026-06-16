const NAV = [
  { label: "Peta Situs", href: "#" },
  { label: "Arsip Digital", href: "#" },
  { label: "Publikasi", href: "#" },
];

const HELP = [
  { label: "Pusat Bantuan", href: "#" },
  { label: "Dokumentasi API", href: "#" },
  { label: "Keamanan", href: "#" },
];

export function DashboardFooter() {
  return (
    <footer className="mt-stack-lg grid w-full grid-cols-1 gap-gutter border-t-2 border-heritage-gold-deep bg-tertiary px-margin-mobile py-stack-lg text-on-tertiary md:grid-cols-12 md:px-margin-tablet lg:px-10">
      <div className="mb-8 md:col-span-4 md:mb-0">
        <h4 className="mb-4 font-headline-md text-xl leading-tight text-heritage-gold-deep">
          Kantor Pelestarian Kebudayaan Gorontalo
        </h4>
        <p className="font-body-md leading-relaxed text-on-tertiary/60">
          Unit Pelaksana Teknis Kementerian Kebudayaan yang bertugas
          melaksanakan pelestarian cagar budaya dan objek pemajuan kebudayaan.
        </p>
      </div>
      <div className="md:col-span-2">
        <h5 className="mb-6 font-label-caps text-label-caps uppercase tracking-widest text-white">
          Navigasi
        </h5>
        <ul className="space-y-3">
          {NAV.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-on-tertiary/60 transition-all hover:text-heritage-gold-deep"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="md:col-span-2">
        <h5 className="mb-6 font-label-caps text-label-caps uppercase tracking-widest text-white">
          Bantuan
        </h5>
        <ul className="space-y-3">
          {HELP.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-on-tertiary/60 transition-all hover:text-heritage-gold-deep"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-8 flex flex-col justify-between md:col-span-4 md:mt-0">
        <div className="text-right">
          <p className="text-xs uppercase leading-relaxed tracking-widest text-on-tertiary/40">
            © 2024 Balai Pelestarian Kebudayaan Wilayah XVII.
            <br />
            Kementerian Kebudayaan Republik Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}
