import Link from "next/link";

// Shown when an authenticated user reaches a route their role can't access
// (e.g. an ADMIN visiting /super-admin/*). Middleware redirects here.
export default function UnauthorizedPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-8 text-center">
      <p className="text-sm font-semibold tracking-widest text-gray-400">403</p>
      <h1 className="text-2xl font-bold text-gray-900">Akses Ditolak</h1>
      <p className="max-w-md text-gray-600">
        Anda tidak memiliki izin untuk mengakses halaman ini. Hubungi
        administrator jika Anda yakin ini sebuah kesalahan.
      </p>
      <Link
        href="/"
        className="mt-2 rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
