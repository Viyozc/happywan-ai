"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  CheckCircle2,
  Clock3,
  Download,
  Film,
  ImagePlay,
  ListVideo,
  LoaderCircle,
  Plus,
  Sparkles,
  Type,
} from "lucide-react";
import { MODELS, VIDEO_MODES, type VideoMode } from "@/lib/constants";
import type { JobRow } from "@/lib/jobs";

export type JobListItem = JobRow & {
  outputUrl: string | null;
};

type StatusFilter = "all" | JobRow["status"];

const STATUS_FILTERS: { id: StatusFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "succeeded", label: "Ready" },
  { id: "running", label: "Running" },
  { id: "queued", label: "Queued" },
  { id: "failed", label: "Failed" },
];

const MODE_META: Record<
  string,
  { label: string; href: string; icon: typeof Film }
> = {
  r2v: { label: "Reference", href: "/reference-to-video", icon: Film },
  i2v: { label: "Image to Video", href: "/image-to-video", icon: ImagePlay },
  t2v: { label: "Text to Video", href: "/text-to-video", icon: Type },
  edit: { label: "Editor", href: "/video-editor", icon: Sparkles },
  extend: { label: "Extend", href: "/video-editor", icon: Sparkles },
};

function modeMeta(mode: VideoMode | string) {
  return MODE_META[mode] ?? { label: mode.toUpperCase(), href: "/text-to-video", icon: Film };
}

function modelName(id: string) {
  return MODELS.find((m) => m.id === id)?.name ?? id;
}

function formatWhen(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const diff = Date.now() - date.getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days}d ago`;
  return date.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function StatusPill({ status }: { status: JobRow["status"] }) {
  const Icon =
    status === "succeeded"
      ? CheckCircle2
      : status === "failed"
        ? AlertCircle
        : status === "running"
          ? LoaderCircle
          : Clock3;
  const label =
    status === "succeeded"
      ? "Ready"
      : status === "failed"
        ? "Failed"
        : status === "running"
          ? "Running"
          : "Queued";

  return (
    <span className="job-status" data-status={status}>
      <Icon size={13} className={status === "running" ? "job-spin" : undefined} />
      {label}
    </span>
  );
}

function JobMedia({ job }: { job: JobListItem }) {
  if (job.status === "succeeded" && job.outputUrl) {
    return (
      <a className="job-media" href={job.outputUrl} target="_blank" rel="noreferrer">
        <video src={job.outputUrl} muted playsInline preload="metadata" />
        <span className="job-media-play">Play</span>
      </a>
    );
  }

  const Icon = modeMeta(job.mode).icon;
  return (
    <div className="job-media" data-empty="true" data-status={job.status}>
      <Icon size={22} />
    </div>
  );
}

export function JobsView({
  jobs,
  error,
}: {
  jobs: JobListItem[];
  error: string | null;
}) {
  const [filter, setFilter] = useState<StatusFilter>("all");

  const counts = useMemo(() => {
    const base: Record<StatusFilter, number> = {
      all: jobs.length,
      succeeded: 0,
      running: 0,
      queued: 0,
      failed: 0,
    };
    for (const job of jobs) base[job.status] += 1;
    return base;
  }, [jobs]);

  const visible = useMemo(
    () => (filter === "all" ? jobs : jobs.filter((j) => j.status === filter)),
    [jobs, filter],
  );

  if (error) {
    return (
      <div className="jobs-page">
        <header className="jobs-hero">
          <h1 className="display jobs-title">My Jobs</h1>
          <p className="jobs-lead">Could not load generation history.</p>
        </header>
        <div className="jobs-banner" data-tone="danger">
          <AlertCircle size={18} />
          <div>
            <strong>Database unavailable</strong>
            <p>Apply local migrations first: `yarn db:migrate:local`.</p>
            <p className="jobs-banner-detail">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="jobs-page">
      <header className="jobs-hero">
        <div className="jobs-hero-copy">
          <p className="jobs-kicker">
            <ListVideo size={14} /> Library
          </p>
          <h1 className="display jobs-title">My Jobs</h1>
          <p className="jobs-lead">
            Recent HappyWan renders with prompt, specs, and downloadable output.
          </p>
        </div>
        <Link href="/reference-to-video" className="btn btn-primary jobs-cta">
          <Plus size={16} /> New video
        </Link>
      </header>

      {!jobs.length ? (
        <div className="jobs-empty">
          <div className="jobs-empty-icon">
            <Film size={28} />
          </div>
          <h2>No jobs yet</h2>
          <p>Generate a clip from text, an image, or multimodal references.</p>
          <div className="jobs-empty-actions">
            {VIDEO_MODES.slice(0, 3).map((mode) => (
              <Link key={mode.id} href={mode.href} className="btn btn-ghost">
                {mode.label}
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <>
          <div className="jobs-toolbar" role="tablist" aria-label="Filter by status">
            {STATUS_FILTERS.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={filter === item.id}
                className="jobs-filter"
                data-active={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span>{counts[item.id]}</span>
              </button>
            ))}
          </div>

          {!visible.length ? (
            <div className="jobs-empty jobs-empty-compact">
              <p>No {filter} jobs in this list.</p>
              <button type="button" className="btn btn-ghost" onClick={() => setFilter("all")}>
                Show all
              </button>
            </div>
          ) : (
            <ul className="jobs-list">
              {visible.map((job) => {
                const mode = modeMeta(job.mode);
                const ModeIcon = mode.icon;
                return (
                  <li key={job.id} className="job-row">
                    <JobMedia job={job} />

                    <div className="job-body">
                      <div className="job-top">
                        <StatusPill status={job.status} />
                        <time dateTime={job.created_at}>{formatWhen(job.created_at)}</time>
                      </div>

                      <p className="job-prompt" title={job.prompt}>
                        {job.prompt || "Untitled prompt"}
                      </p>

                      <div className="job-meta">
                        <Link href={mode.href} className="job-chip">
                          <ModeIcon size={12} />
                          {mode.label}
                        </Link>
                        <span className="job-chip">{modelName(job.model)}</span>
                        <span className="job-chip">{job.resolution}</span>
                        <span className="job-chip">{job.duration}s</span>
                        <span className="job-chip">{job.aspect_ratio}</span>
                        {job.audio ? <span className="job-chip">Audio</span> : null}
                      </div>

                      {job.status === "failed" && job.error ? (
                        <p className="job-error">{job.error}</p>
                      ) : null}

                      <p className="job-id" title={job.id}>
                        {job.id}
                      </p>
                    </div>

                    <div className="job-actions">
                      {job.outputUrl ? (
                        <>
                          <a className="btn btn-primary job-action" href={job.outputUrl} download>
                            <Download size={15} /> Download
                          </a>
                          <a
                            className="btn btn-ghost job-action"
                            href={job.outputUrl}
                            target="_blank"
                            rel="noreferrer"
                          >
                            Open
                          </a>
                        </>
                      ) : job.status === "running" || job.status === "queued" ? (
                        <span className="job-wait">Working…</span>
                      ) : (
                        <Link href={mode.href} className="btn btn-ghost job-action">
                          Retry
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </div>
  );
}
