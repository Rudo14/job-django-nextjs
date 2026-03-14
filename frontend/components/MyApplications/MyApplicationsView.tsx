"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import PostCard from "../shared/PostCard";
import { useAuthStore } from "../../store/authStore";
import { usePostsStore } from "../../store/postsStore";
import type { MyApplicationItem } from "../../services/postsService";

export default function MyApplicationsView() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);
  const { myApplications, fetchMyApplications, isLoading, error } =
    usePostsStore();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }
    if (user?.user_type === "employer") {
      router.replace("/");
      return;
    }
    fetchMyApplications();
  }, [user, fetchMyApplications, router]);

  if (!user) {
    return null;
  }

  if (user?.user_type === "employer") {
    return null;
  }

  if (error) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">My applications</h1>
        <p className="mt-4 text-sm text-error">{error}</p>
        <Link
          href="/jobs"
          className="mt-4 inline-block text-sm font-medium text-foreground/80 hover:text-foreground"
        >
          ← Back to All jobs
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-2xl font-bold text-foreground">My applications</h1>
      <p className="mt-2 text-foreground/80">
        Jobs you have applied to. Click a card to view details.
      </p>
      {isLoading ? (
        <p className="mt-6 text-sm text-foreground/80">Loading…</p>
      ) : myApplications.length === 0 ? (
        <div className="mt-8 rounded-xl border border-border bg-surface p-8 text-center">
          <p className="text-foreground/80">
            You have not applied to any jobs yet.
          </p>
          <Link
            href="/jobs"
            className="mt-4 inline-block text-sm font-medium text-accent hover:opacity-90"
          >
            Browse all jobs →
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {myApplications.map((item: MyApplicationItem) => (
            <div key={item.post.id} className="flex flex-col">
              <PostCard post={item.post} href={`/jobs/${item.post.id}`} />
              <p className="mt-2 text-xs text-foreground/60">
                Applied on {new Date(item.applied_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
