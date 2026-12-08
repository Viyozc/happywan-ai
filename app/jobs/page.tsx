import type { Metadata } from "next";
import { AppShell } from "@/components/app-shell";
import { JobsView, type JobListItem } from "@/components/jobs-view";
import { listJobs } from "@/lib/jobs";
import { publicMediaPath } from "@/lib/r2";

export const metadata: Metadata = {
  title: "My Jobs",
  description: "HappyWan generation history with downloadable outputs from R2.",
};

export const dynamic = "force-dynamic";

export default async function JobsPage() {
  let jobs: JobListItem[] = [];
  let error: string | null = null;

  try {
    const rows = await listJobs(50);
    jobs = rows.map((job) => ({
      ...job,
      outputUrl: job.output_key ? publicMediaPath(job.output_key) : null,
    }));
  } catch (err) {
    error = err instanceof Error ? err.message : "Failed to load jobs";
  }

  return (
    <AppShell>
      <main>
        <JobsView jobs={jobs} error={error} />
      </main>
    </AppShell>
  );
}
