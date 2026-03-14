"use client";

import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { usePostsStore } from "@/store/postsStore";
import EmployerPostView from "./EmployerPostView";

export default function EmployerJobDetailView() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id ? Number(params.id) : NaN;
  const {
    currentPost,
    postApplications,
    fetchPost,
    fetchPostApplications,
    isLoading,
    error,
  } = usePostsStore();

  useEffect(() => {
    if (!Number.isNaN(id)) {
      fetchPost(id);
    }
  }, [id, fetchPost]);

  useEffect(() => {
    if (!Number.isNaN(id) && currentPost?.id === id) {
      fetchPostApplications(id);
    }
  }, [id, currentPost?.id, fetchPostApplications]);

  if (Number.isNaN(id)) {
    router.replace("/employer/jobs");
    return null;
  }

  if (error) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">Job post</h1>
        <p className="mt-4 text-sm text-error">{error}</p>
        <button
          type="button"
          onClick={() => router.push("/employer/jobs")}
          className="mt-4 text-sm font-medium text-foreground/80 hover:text-foreground"
        >
          ← Back to My jobs
        </button>
      </div>
    );
  }

  if (isLoading || !currentPost) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">Job post</h1>
        <p className="mt-6 text-sm text-foreground/80">
          {isLoading ? "Loading…" : "Post not found."}
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="mb-6 text-2xl font-bold text-foreground">Job post</h1>
      <EmployerPostView post={currentPost} />

      <section className="mt-8 rounded-xl border border-border bg-surface p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-foreground">Who applied</h2>
        <p className="mt-1 text-sm text-foreground/70">
          People who clicked Apply on this job. Contact them via the email
          below.
        </p>
        {postApplications.length === 0 ? (
          <p className="mt-4 rounded-lg border border-border bg-background/30 px-4 py-6 text-center text-sm text-foreground/70">
            No applications yet. When candidates click Apply on this job, they
            will appear here.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {postApplications.map((app) => (
              <li
                key={app.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-background/50 px-4 py-3 text-sm"
              >
                <div className="min-w-0">
                  <p className="font-medium text-foreground">
                    {app.applicant_name || app.applicant_email}
                  </p>
                  <p className="text-foreground/70">
                    <a
                      href={`mailto:${app.applicant_email}`}
                      className="hover:text-foreground underline"
                    >
                      {app.applicant_email}
                    </a>
                  </p>
                </div>
                <span className="shrink-0 text-xs text-foreground/60">
                  Applied {new Date(app.created_at).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
