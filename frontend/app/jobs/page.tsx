import { Suspense } from "react";
import AllJobsView from "@/components/Jobs/AllJobsView";

export default function JobsPage() {
  return (
    <Suspense
      fallback={
        <div className="container mx-auto max-w-6xl px-4 py-12">
          <h1 className="text-2xl font-bold text-foreground">All jobs</h1>
          <p className="mt-6 text-sm text-foreground/80">Loading…</p>
        </div>
      }
    >
      <AllJobsView />
    </Suspense>
  );
}
