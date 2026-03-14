"use client";

import Link from "next/link";
import Image from "next/image";
import { useAuthStore } from "../../store/authStore";

export default function Header() {
  const user = useAuthStore((state) => state.user);
  const isLoggedIn = !!user;

  return (
    <header className="sticky top-0 z-50 bg-surface backdrop-blur">
      <div className="container mx-auto max-w-6xl flex h-14 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-foreground"
        >
          <Image
            src="/logo.png"
            alt="Jobs"
            width={100}
            height={100}
            className=""
          />
        </Link>
        <nav className="flex items-center gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-foreground transition hover:opacity-80"
          >
            Home
          </Link>
          <Link
            href="/jobs"
            className="text-sm font-medium text-foreground transition hover:opacity-80"
          >
            All jobs
          </Link>
          {user?.user_type === "employer" && (
            <Link
              href="/employer"
              className="text-sm font-medium text-foreground transition hover:opacity-80"
            >
              For Employers
            </Link>
          )}
          {isLoggedIn && (
            <>
              {user?.user_type !== "employer" && (
                <Link
                  href="/my-applications"
                  className="text-sm font-medium text-foreground transition hover:opacity-80"
                >
                  My applications
                </Link>
              )}
              <Link
                href="/profile"
                className="text-sm font-medium text-foreground transition hover:opacity-80"
              >
                Profile
              </Link>
            </>
          )}
          {!isLoggedIn && (
            <>
              <Link
                href="/login"
                className="text-sm font-medium text-foreground transition hover:opacity-80"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="text-sm font-medium text-foreground transition hover:opacity-80"
              >
                Register
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
