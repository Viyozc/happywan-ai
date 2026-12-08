import type { ModelId, Resolution, VideoMode } from "@/lib/constants";
import { getEnv } from "@/lib/env";
import { createId } from "@/lib/id";
import { ensureSchema } from "@/lib/schema";

export type JobRow = {
  id: string;
  mode: VideoMode;
  model: ModelId;
  prompt: string;
  negative_prompt: string;
  status: "queued" | "running" | "succeeded" | "failed";
  resolution: Resolution;
  aspect_ratio: string;
  duration: number;
  audio: number;
  input_keys: string;
  output_key: string | null;
  error: string | null;
  provider_task_id: string | null;
  created_at: string;
  updated_at: string;
};

export type CreateJobInput = {
  mode: VideoMode;
  model: ModelId;
  prompt: string;
  negativePrompt?: string;
  resolution: Resolution;
  aspectRatio: string;
  duration: number;
  audio: boolean;
  inputKeys?: string[];
};

export async function createJob(input: CreateJobInput): Promise<JobRow> {
  await ensureSchema();
  const { DB } = getEnv();
  const id = createId("job");
  const now = new Date().toISOString();
  await DB.prepare(
    `INSERT INTO jobs (
      id, mode, model, prompt, negative_prompt, status, resolution, aspect_ratio,
      duration, audio, input_keys, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, 'queued', ?, ?, ?, ?, ?, ?, ?)`,
  )
    .bind(
      id,
      input.mode,
      input.model,
      input.prompt,
      input.negativePrompt ?? "",
      input.resolution,
      input.aspectRatio,
      input.duration,
      input.audio ? 1 : 0,
      JSON.stringify(input.inputKeys ?? []),
      now,
      now,
    )
    .run();

  const job = await getJob(id);
  if (!job) throw new Error("Failed to create job");
  return job;
}

export async function getJob(id: string): Promise<JobRow | null> {
  await ensureSchema();
  const { DB } = getEnv();
  return DB.prepare("SELECT * FROM jobs WHERE id = ?").bind(id).first<JobRow>();
}

export async function listJobs(limit = 30): Promise<JobRow[]> {
  await ensureSchema();
  const { DB } = getEnv();
  const result = await DB.prepare(
    "SELECT * FROM jobs ORDER BY created_at DESC LIMIT ?",
  )
    .bind(limit)
    .all<JobRow>();
  return result.results ?? [];
}

export async function updateJob(
  id: string,
  patch: Partial<{
    status: JobRow["status"];
    output_key: string | null;
    error: string | null;
    provider_task_id: string | null;
  }>,
): Promise<JobRow | null> {
  await ensureSchema();
  const { DB } = getEnv();
  const fields: string[] = [];
  const values: unknown[] = [];

  for (const [key, value] of Object.entries(patch)) {
    if (value === undefined) continue;
    fields.push(`${key} = ?`);
    values.push(value);
  }
  if (!fields.length) return getJob(id);

  fields.push("updated_at = ?");
  values.push(new Date().toISOString());
  values.push(id);

  await DB.prepare(`UPDATE jobs SET ${fields.join(", ")} WHERE id = ?`)
    .bind(...values)
    .run();
  return getJob(id);
}
