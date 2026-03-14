"use client";

import { useEffect } from "react";
import PostCard from "../shared/PostCard";
import { usePostsStore } from "../../store/postsStore";

export default function EmployerJobs() {
  const { posts, fetchPosts, isLoading, error } = usePostsStore();

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  if (error) {
    return (
      <div className="container mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-2xl font-bold text-foreground">My jobs</h1>
        <p className="mt-4 text-sm text-error">{error}</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-2xl font-bold text-foreground">My jobs</h1>
      <p className="mt-2 text-foreground/80">Your posted jobs appear here.</p>
      {isLoading ? (
        <p className="mt-6 text-sm text-foreground/80">Loading…</p>
      ) : posts.length === 0 ? (
        <p className="mt-6 text-sm text-foreground/80">
          No jobs yet. Create one from the overview.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              href={`/employer/jobs/${post.id}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
