"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import PostCard from "../shared/PostCard";
import { useAuthStore } from "../../store/authStore";
import { usePostsStore } from "../../store/postsStore";

export default function HomeLatestPosts() {
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const { latestPosts, fetchLatestPosts } = usePostsStore();

  useEffect(() => {
    fetchLatestPosts();
  }, [fetchLatestPosts]);

  const handlePostClick = (postId: number) => {
    if (!user) {
      router.push("/login");
      return;
    }
    router.push(`/jobs/${postId}`);
  };

  if (!latestPosts.length) {
    return null;
  }

  return (
    <section className="container mx-auto max-w-6xl px-4 py-12">
      <h2 className="text-2xl font-bold text-foreground">Last 3 posts</h2>
      <p className="mt-1 text-sm text-foreground/80">
        Latest job posts. Sign in to view all jobs and open details.
      </p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {latestPosts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onClick={() => handlePostClick(post.id)}
          />
        ))}
      </div>
    </section>
  );
}
