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

type Props = {
  post: PostResponse;
  backHref?: string;
  backLabel?: string;
  /** Show "Apply" button that opens email to company_email */
  showApplyButton?: boolean;
  /** User has already applied (show "Applied" instead of button) */
  applied?: boolean;
  /** When Apply is clicked: record application then open mailto */
  onApplyClick?: (postId: number, mailto: string | null) => void;
};

export default function EmployerPostView({
  post,
  backHref = "/employer/jobs",
  backLabel = "Back to My jobs",
  showApplyButton = false,
  applied = false,
  onApplyClick,
}: Props) {
  const languageIcon = getLanguageIconUrl(post.language);
  const countryCode = getCountryCode(post.location);
  const companyEmail = (post.company_email ?? "").trim();
  const hasCompanyEmail = Boolean(companyEmail);
  const applyMailto = hasCompanyEmail
    ? `mailto:${encodeURIComponent(companyEmail)}`
    : null;

  return (
    <div className="mx-auto max-w-2xl rounded-xl border border-border bg-surface p-6 shadow-sm">
      <div className="mb-6">
        <Link
          href={backHref}
          className="text-sm font-medium text-foreground/80 hover:text-foreground"
        >
          ← {backLabel}
        </Link>
      </div>

      <dl className="space-y-4">
        {post.company_name ? (
          <div className={rowClass}>
            <dt className={labelClass}>Company:</dt>
            <dd className={valueClass}>{post.company_name}</dd>
          </div>
        ) : null}

        {post.company_email ? (
          <div className={rowClass}>
            <dt className={labelClass}>Company email:</dt>
            <dd className={valueClass}>{post.company_email}</dd>
          </div>
        ) : null}

        {post.description ? (
          <div className={rowClass}>
            <dt className={`${labelClass} self-start`}>Description:</dt>
            <dd className={`${valueClass} whitespace-pre-wrap`}>
              {post.description}
            </dd>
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

        <div className={`${rowClass} border-t border-border pt-4`}>
          <dt className={labelClass}>Created:</dt>
          <dd className="text-sm text-foreground/60">
            {new Date(post.created_at).toLocaleString()}
          </dd>
        </div>
        <div className={rowClass}>
          <dt className={labelClass}>Updated:</dt>
          <dd className="text-sm text-foreground/60">
            {new Date(post.updated_at).toLocaleString()}
          </dd>
        </div>
      </dl>

      {showApplyButton && (
        <div className="mt-6 border-t border-border pt-6">
          {applied ? (
            <p className="text-center font-medium text-foreground/70">
              Applied
            </p>
          ) : applyMailto ? (
            <a
              href={applyMailto}
              onClick={(e) => {
                if (onApplyClick) {
                  e.preventDefault();
                  onApplyClick(post.id, applyMailto);
                }
              }}
              className="inline-flex w-full items-center justify-center rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-white shadow-md transition hover:opacity-90 sm:w-auto sm:min-w-40"
            >
              Apply
            </a>
          ) : (
            <p className="text-sm text-foreground/60">
              No contact email to apply. The company has not added an email for
              this job.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
