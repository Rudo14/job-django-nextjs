"use client";

import Image from "next/image";
import Link from "next/link";
import ReactCountryFlag from "react-country-flag";
import {
  getLanguageIconUrl,
  getCountryCode,
  postRowClass as rowClass,
  postLabelClass as labelClass,
  postValueClass as valueClass,
} from "../../lib/postDisplayUtils";
import { getWorkTypeStatusClass } from "../../lib/workTypeStatus";
import type { PostResponse } from "../../services/postsService";

const cardClass =
  "flex h-full flex-col rounded-xl border border-border bg-surface p-5 shadow-sm transition hover:shadow-md hover:border-foreground/30";

type PostCardProps = {
  post: PostResponse;
  href?: string;
  onClick?: () => void;
  /** Show Apply button that opens email to company_email */
  showApplyButton?: boolean;
  /** User has already applied to this job (show "Applied" instead of button) */
  applied?: boolean;
  /** Called when user clicks Apply: record application then open mailto */
  onApplyClick?: (
    e: React.MouseEvent,
    postId: number,
    mailto: string | null,
  ) => void;
};

function PostCardContent({
  post,
  showApplyButton,
  applied,
  onApplyClick,
}: {
  post: PostResponse;
  showApplyButton?: boolean;
  applied?: boolean;
  onApplyClick?: (
    e: React.MouseEvent,
    postId: number,
    mailto: string | null,
  ) => void;
}) {
  const languageIcon = getLanguageIconUrl(post.language);
  const countryCode = getCountryCode(post.location);
  const companyEmail = (post.company_email ?? "").trim();
  const hasCompanyEmail = Boolean(companyEmail);
  const applyMailto = hasCompanyEmail
    ? `mailto:${encodeURIComponent(companyEmail)}`
    : null;

  return (
    <div className="flex flex-1 flex-col">
      <dl className="flex flex-1 flex-col space-y-2.5">
        {post.company_name ? (
          <div className={rowClass}>
            <dt className={labelClass}>Company:</dt>
            <dd className={valueClass}>{post.company_name}</dd>
          </div>
        ) : null}
        {post.company_email ? (
          <div className={rowClass}>
            <dt className={labelClass}>Email:</dt>
            <dd className={valueClass}>{post.company_email}</dd>
          </div>
        ) : null}
        {post.description ? (
          <div className={rowClass}>
            <dt className={labelClass}>Description:</dt>
            <dd className={`${valueClass} line-clamp-2`}>{post.description}</dd>
          </div>
        ) : null}
        {post.language ? (
          <div className={`${rowClass} items-center`}>
            <dt className={labelClass}>Language:</dt>
            <dd className={`${valueClass} flex items-center gap-1.5`}>
              {languageIcon ? (
                <Image
                  src={languageIcon}
                  alt=""
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 rounded"
                />
              ) : null}
              {post.language}
            </dd>
          </div>
        ) : null}
        {post.location ? (
          <div className={`${rowClass} items-center`}>
            <dt className={labelClass}>Location:</dt>
            <dd className={`${valueClass} flex items-center gap-1.5`}>
              {countryCode ? (
                <ReactCountryFlag
                  countryCode={countryCode}
                  svg
                  style={{ width: "1rem", height: "1rem" }}
                />
              ) : null}
              {post.location}
            </dd>
          </div>
        ) : null}
        {post.work_type ? (
          <div className={rowClass}>
            <dt className={labelClass}>Work type:</dt>
            <dd>
              <span className={getWorkTypeStatusClass(post.work_type)}>
                {post.work_type}
              </span>
            </dd>
          </div>
        ) : null}
        {Array.isArray(post.tags) && post.tags.length > 0 ? (
          <div className={rowClass}>
            <dt className={labelClass}>Tags:</dt>
            <dd className="flex flex-wrap gap-1.5">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-foreground/10 px-2 py-0.5 text-xs text-foreground/80"
                >
                  {tag}
                </span>
              ))}
            </dd>
          </div>
        ) : null}
        <div
          className={`${rowClass} mt-auto items-center pt-1 border-t border-border`}
        >
          <dt className={labelClass}>Created:</dt>
          <dd className="text-xs text-foreground/60">
            {new Date(post.created_at).toLocaleDateString()}
          </dd>
        </div>
      </dl>

      {showApplyButton && (
        <div className="mt-3 pt-3 border-t border-border">
          {applied ? (
            <p className="text-center text-sm font-medium text-foreground/70">
              Applied
            </p>
          ) : applyMailto ? (
            <a
              href={applyMailto}
              onClick={(e) => {
                e.stopPropagation();
                if (onApplyClick) {
                  e.preventDefault();
                  onApplyClick(e, post.id, applyMailto);
                }
              }}
              className="inline-flex w-full items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90"
            >
              Apply
            </a>
          ) : (
            <p className="text-xs text-foreground/60">No contact email</p>
          )}
        </div>
      )}
    </div>
  );
}

export default function PostCard({
  post,
  href,
  onClick,
  showApplyButton,
  applied,
  onApplyClick,
}: PostCardProps) {
  const isInteractive = Boolean(onClick && !href);
  const content = (
    <article
      className={`${cardClass} ${isInteractive ? "cursor-pointer" : ""}`}
      {...(isInteractive
        ? {
            role: "button" as const,
            tabIndex: 0,
            onClick,
            onKeyDown: (e: React.KeyboardEvent) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick?.();
              }
            },
          }
        : {})}
    >
      <PostCardContent
        post={post}
        showApplyButton={showApplyButton}
        applied={applied}
        onApplyClick={showApplyButton ? onApplyClick : undefined}
      />
    </article>
  );

  if (href) {
    return (
      <Link href={href} className="block h-full">
        {content}
      </Link>
    );
  }

  return content;
}
