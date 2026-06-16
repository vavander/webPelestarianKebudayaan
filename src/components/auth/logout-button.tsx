import { logoutAction } from "@/server/actions/auth";

// Server component: renders a form that posts to the logout server action.
// Drop it into the admin/super-admin shell. Redirects to "/" after sign-out.
export function LogoutButton({ className }: { className?: string }) {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className={
          className ??
          "rounded-md px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
        }
      >
        Keluar
      </button>
    </form>
  );
}
