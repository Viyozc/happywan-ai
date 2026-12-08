import { getJob } from "@/lib/jobs";
import { publicMediaPath } from "@/lib/r2";

export const runtime = "edge";

export async function GET(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const { id } = await context.params;
  const job = await getJob(id);
  if (!job) {
    return Response.json({ error: "Job not found" }, { status: 404 });
  }
  return Response.json({
    ok: true,
    job: {
      ...job,
      outputUrl: job.output_key ? publicMediaPath(job.output_key) : null,
    },
  });
}
