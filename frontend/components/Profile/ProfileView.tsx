"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../store/authStore";

export default function ProfileView() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  useEffect(() => {
    if (user === null && typeof window !== "undefined") {
      router.replace("/login");
    }
  }, [user, router]);

  async function handleLogout() {
    await logout();
    router.push("/login");
  }

  if (!user) {
    return null;
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-2xl font-bold text-foreground">Profile</h1>
      <p className="mt-1 text-foreground/80">Your account details.</p>
      <div className="mt-8 max-w-md rounded-xl border border-border bg-surface p-6">
        <dl className="space-y-4">
          <div className="flex gap-2 text-sm">
            <dt className="w-24 shrink-0 font-medium text-foreground/70">
              Email:
            </dt>
            <dd className="text-foreground">{user.email}</dd>
          </div>
          <div className="flex gap-2 text-sm">
            <dt className="w-24 shrink-0 font-medium text-foreground/70">
              First name:
            </dt>
            <dd className="text-foreground">{user.first_name || "—"}</dd>
          </div>
          <div className="flex gap-2 text-sm">
            <dt className="w-24 shrink-0 font-medium text-foreground/70">
              Last name:
            </dt>
            <dd className="text-foreground">{user.last_name || "—"}</dd>
          </div>
          <div className="flex gap-2 text-sm">
            <dt className="w-24 shrink-0 font-medium text-foreground/70">
              Account type:
            </dt>
            <dd className="text-foreground capitalize">{user.user_type}</dd>
          </div>
        </dl>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition hover:opacity-90"
          >
            Logout
          </button>
          <Link
            href="/"
            className="rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-foreground transition hover:opacity-90"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
