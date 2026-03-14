"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuthStore } from "../../store/authStore";

export default function EmployerGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const [mounted, setMounted] = useState<boolean>(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (user?.user_type !== "employer") {
      router.replace("/");
    }
  }, [mounted, user, router]);

  // Wait for client hydration to avoid flash
  if (!mounted) {
    return null;
  }

  if (!user || user.user_type !== "employer") {
    return null;
  }

  return <>{children}</>;
}
