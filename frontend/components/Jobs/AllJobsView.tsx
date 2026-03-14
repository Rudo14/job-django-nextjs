"use client";

import { useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PostCard from "../shared/PostCard";
import { useAuthStore } from "../../store/authStore";
import { usePostsStore } from "../../store/postsStore";

export default function AllJobsView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const user = useAuthStore((s) => s.user);
  const {
    allPosts,
    allPostsPage,
    allPostsTotalPages,
    appliedPostIds,
    fetchAllPosts,
    fetchAppliedPostIds,
    applyToPost,
    isLoading,
    error,
  } = usePostsStore();

  useEffect(() => {
    const pageParam = searchParams.get("page");
    const page = pageParam ? Number(pageParam) || 1 : 1;
    const search = searchParams.get("search") || undefined;
    fetchAllPosts(page, search);
    if (user && user.user_type !== "employer") {
      fetchAppliedPostIds();
    }
  }, [user, searchParams, fetchAllPosts, fetchAppliedPostIds]);

  const handleApplyClick = useCallback(
    async (_e: React.MouseEvent, postId: number, mailto: string | null) => {
      if (!user) {
        router.push("/login");
        return;
      }
      try {
        await applyToPost(postId);
        if (mailto) window.location.href = mailto;
      } catch {
        // Error shown in store
      }
    },
    [applyToPost, user, router],
  );

  const goToPage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }
    router.push(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  const canPrev = allPostsPage > 1;
  const canNext = allPostsPage < allPostsTotalPages;

  if (error) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">All jobs</h1>
        <p className="mt-4 text-sm text-error">{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-2xl font-bold text-foreground">All jobs</h1>
      <p className="mt-2 text-foreground/80">Browse all job posts.</p>
      {isLoading ? (
        <p className="mt-6 text-sm text-foreground/80">Loading…</p>
      ) : allPosts.length === 0 ? (
        <p className="mt-6 text-sm text-foreground/80">No jobs yet.</p>
      ) : (
        <>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {allPosts.map((post) => (
              <PostCard
                key={post.id}
                post={post}
                onClick={() => router.push(`/jobs/${post.id}`)}
                showApplyButton={user?.user_type !== "employer"}
                applied={appliedPostIds.includes(post.id)}
                onApplyClick={handleApplyClick}
              />
            ))}
          </div>
          {allPostsTotalPages > 1 && (
            <div className="mt-8 flex items-center justify-between gap-4 text-sm text-foreground/80">
              <button
                type="button"
                onClick={() => canPrev && goToPage(allPostsPage - 1)}
                disabled={!canPrev}
                className="rounded-lg border border-border bg-surface px-3 py-1.5 disabled:opacity-50"
              >
                ← Previous
              </button>
              <span>
                Page <span className="font-medium">{allPostsPage}</span> of{" "}
                <span className="font-medium">{allPostsTotalPages}</span>
              </span>
              <button
                type="button"
                onClick={() => canNext && goToPage(allPostsPage + 1)}
                disabled={!canNext}
                className="rounded-lg border border-border bg-surface px-3 py-1.5 disabled:opacity-50"
              >
                Next →
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
