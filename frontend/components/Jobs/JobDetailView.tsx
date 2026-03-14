"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import EmployerPostView from "../Employer/EmployerPostView";
import { useAuthStore } from "../../store/authStore";
import { usePostsStore } from "../../store/postsStore";

export default function JobDetailView() {
  const params = useParams();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const id = params?.id ? Number(params.id) : NaN;
  const {
    currentPost,
    appliedPostIds,
    fetchPublicPost,
    fetchAppliedPostIds,
    applyToPost,
    isLoading,
    error,
  } = usePostsStore();
  const [applied, setApplied] = useState(false);

  useEffect(() => {
    if (!user) {
      router.replace("/login");
      return;
    }
    if (!Number.isNaN(id)) {
      fetchPublicPost(id);
      if (user?.user_type !== "employer") {
        fetchAppliedPostIds();
      }
    }
  }, [user, id, fetchPublicPost, fetchAppliedPostIds, router]);

  const appliedOrFromStore =
    applied || (Number.isFinite(id) && appliedPostIds.includes(id));

  const handleApplyClick = useCallback(
    async (postId: number, mailto: string | null) => {
      try {
        await applyToPost(postId);
        setApplied(true);
        if (mailto) window.location.href = mailto;
      } catch {
        // Error in store
      }
    },
    [applyToPost],
  );

  if (!user) {
    return null;
  }

  if (Number.isNaN(id)) {
    router.replace("/");
    return null;
  }

  if (error) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">Job</h1>
        <p className="mt-4 text-sm text-error">{error}</p>
        <button
          type="button"
          onClick={() => router.push("/")}
          className="mt-4 text-sm font-medium text-foreground/80 hover:text-foreground"
        >
          ← Back to home
        </button>
      </div>
    );
  }

  if (isLoading || !currentPost) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">Job</h1>
        <p className="mt-6 text-sm text-foreground/80">
          {isLoading ? "Loading…" : "Post not found."}
        </p>
      </div>
    );
  }

  const canApply = user?.user_type !== "employer";

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold text-foreground">Job</h1>
      <EmployerPostView
        post={currentPost}
        backHref="/"
        backLabel="Back to home"
        showApplyButton={canApply}
        applied={appliedOrFromStore}
        onApplyClick={handleApplyClick}
      />
    </div>
  );
}
