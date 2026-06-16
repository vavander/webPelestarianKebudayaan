import { redirect } from "next/navigation";

import { auth } from "@/lib/auth";
import { LoginForm } from "@/components/auth/login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  // Already signed in? Skip the form, go to the right dashboard.
  const session = await auth();
  if (session?.user) {
    redirect(
      session.user.role === "SUPER_USER"
        ? "/super-admin/dashboard"
        : "/admin/dashboard",
    );
  }

  const { callbackUrl } = await searchParams;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
      <div className="w-full max-w-sm rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <div className="mb-6 text-center">
          <h1 className="text-xl font-bold text-gray-900">Masuk</h1>
          <p className="mt-1 text-sm text-gray-500">
            Pelestarian Kebudayaan Gorontalo
          </p>
        </div>
        <LoginForm callbackUrl={callbackUrl} />
      </div>
    </main>
  );
}
