"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/employer", label: "Overview" },
  { href: "/employer/jobs", label: "My jobs" },
];

export default function EmployerNavbar() {
  const pathname = usePathname();

  return (
    <nav className="border-b border-border bg-surface">
      <div className="container mx-auto max-w-6xl px-4">
        <ul className="flex gap-1">
          {navItems.map(({ href, label }) => {
            const isActive =
              pathname === href ||
              (href !== "/employer" && pathname.startsWith(href));
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`block px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "border-b-2 border-primary text-primary"
                      : "text-foreground/80 hover:text-foreground"
                  }`}
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
