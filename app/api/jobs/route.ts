import { listJobs } from "@/lib/jobs";
import { publicMediaPath } from "@/lib/r2";

export const runtime = "edge";

export async function GET() {
  const jobs = await listJobs(50);
  return Response.json({
    ok: true,
    jobs: jobs.map((job) => ({
      ...job,
      outputUrl: job.output_key ? publicMediaPath(job.output_key) : null,
    })),
  });
}
