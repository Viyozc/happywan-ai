import type { JobRow } from "@/lib/jobs";
import { getEnv, isMockMode } from "@/lib/env";
import { putOutputVideo } from "@/lib/r2";
import { updateJob } from "@/lib/jobs";

/**
 * HappyWan provider adapter.
 * Real calls target Alibaba Cloud Model Studio workspace host when configured.
 * Mock mode stores a tiny placeholder MP4 and marks the job succeeded.
 */
export async function runHappyWanJob(job: JobRow): Promise<JobRow> {
  await updateJob(job.id, { status: "running" });

  if (isMockMode()) {
    const placeholder = createPlaceholderMp4();
    const output = await putOutputVideo(job.id, placeholder);
    const updated = await updateJob(job.id, {
      status: "succeeded",
      output_key: output.key,
      provider_task_id: `mock_${job.id}`,
      error: null,
    });
    if (!updated) throw new Error("Job missing after mock success");
    return updated;
  }

  const env = getEnv();
  const host = env.HAPPYWAN_WORKSPACE_HOST?.replace(/\/$/, "");
  if (!host) {
    const failed = await updateJob(job.id, {
      status: "failed",
      error: "HAPPYWAN_WORKSPACE_HOST is not configured",
    });
    if (!failed) throw new Error("Job missing after failure");
    return failed;
  }

  try {
    const inputKeys: string[] = JSON.parse(job.input_keys || "[]");
    const media = inputKeys.map((key, index) => ({
      type: inferMediaType(key),
      // Media must be publicly reachable by the provider; wire signed URLs later.
      url: key,
      index,
    }));

    const res = await fetch(`https://${host}/api/v1/services/aigc/video-generation/generation`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.HAPPYWAN_API_KEY}`,
        "Content-Type": "application/json",
        "X-DashScope-Async": "enable",
      },
      body: JSON.stringify({
        model: job.model,
        input: {
          prompt: job.prompt,
          media: media.length ? media : undefined,
        },
        parameters: {
          resolution: job.resolution.toUpperCase(),
          ratio: job.aspect_ratio === "adaptive" ? "adaptive" : job.aspect_ratio,
          duration: job.duration,
          audio: job.audio === 1,
        },
      }),
    });

    if (!res.ok) {
      const text = await res.text();
      throw new Error(`HappyWan API error ${res.status}: ${text.slice(0, 400)}`);
    }

    const data = (await res.json()) as { output?: { task_id?: string }; request_id?: string };
    const taskId = data.output?.task_id || data.request_id || null;
    const updated = await updateJob(job.id, {
      status: "running",
      provider_task_id: taskId,
    });
    if (!updated) throw new Error("Job missing after provider submit");
    return updated;
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown provider error";
    const failed = await updateJob(job.id, { status: "failed", error: message });
    if (!failed) throw error;
    return failed;
  }
}

function inferMediaType(key: string): string {
  if (key.includes("/image/")) return "reference_image";
  if (key.includes("/video/")) return "reference_video";
  if (key.includes("/audio/")) return "reference_audio";
  return "reference_image";
}

/** Minimal valid-ish MP4 box so the UI can offer a downloadable mock result. */
function createPlaceholderMp4(): ArrayBuffer {
  const bytes = new Uint8Array([
    0x00, 0x00, 0x00, 0x18, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d, 0x00, 0x00, 0x00, 0x00,
    0x69, 0x73, 0x6f, 0x6d, 0x6d, 0x70, 0x34, 0x31, 0x00, 0x00, 0x00, 0x08, 0x66, 0x72, 0x65, 0x65,
  ]);
  return bytes.buffer;
}
