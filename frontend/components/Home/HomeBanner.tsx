"use client";
import React, { useState, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Input from "../shared/Input";
import Button from "../shared/Button";
import { theme } from "../../lib/theme";

export default function HomeBanner() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = useCallback(() => {
    const trimmed = query.trim();
    if (!trimmed) {
      router.push("/jobs");
      return;
    }
    const params = new URLSearchParams({ search: trimmed });
    router.push(`/jobs?${params.toString()}`);
  }, [query, router]);

  return (
    <div className="bg-surface pb-32">
      <div className="container mx-auto max-w-6xl px-4">
        <div className="flex w-full flex-col gap-12 lg:flex-row lg:items-center lg:justify-between">
          <div className="mt-24 w-full lg:mt-40">
            <h1 className="text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
              Discover more than
              <br />
              <span className="text-accent">5000+ Jobs</span>
            </h1>
            <p className="pt-6 text-foreground/90 md:pt-10">
              Great platform for the job seeker that searching for new career
              heights and passionate about startups.
            </p>
            <div className="mt-8 flex flex-row flex-wrap items-stretch gap-3 rounded-xl border border-border bg-background/80 p-4 shadow-sm">
              <div className="min-w-0 flex-1 basis-0">
                <Input
                  label="Search for a job"
                  placeholder="Search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  fullWidth
                  size="medium"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleSearch();
                    }
                  }}
                />
              </div>
              <div className="flex shrink-0">
                <Button
                  sx={{
                    backgroundColor: theme.accent,
                    color: theme.background,
                  }}
                  fullWidth={false}
                  onClick={handleSearch}
                >
                  Find a Job
                </Button>
              </div>
            </div>
          </div>
          <div className="relative mt-20 w-full min-h-[280px] lg:min-h-[360px]">
            <Image
              src="/images/pattern.png"
              alt="Decorative"
              fill
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
