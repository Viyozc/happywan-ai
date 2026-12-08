import { ALLOWED_UPLOAD_TYPES, MAX_UPLOAD_BYTES } from "@/lib/constants";
import { getEnv } from "@/lib/env";
import { createId } from "@/lib/id";
import { ensureSchema } from "@/lib/schema";

export function mediaKindFromType(contentType: string): "image" | "video" | "audio" {
  if (contentType.startsWith("image/")) return "image";
  if (contentType.startsWith("video/")) return "video";
  if (contentType.startsWith("audio/")) return "audio";
  throw new Error("Unsupported media type");
}

export async function putUpload(file: File, jobId?: string) {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error("File exceeds 100MB limit");
  }
  if (!ALLOWED_UPLOAD_TYPES.includes(file.type as (typeof ALLOWED_UPLOAD_TYPES)[number])) {
    throw new Error(`Unsupported content type: ${file.type || "unknown"}`);
  }

  await ensureSchema();
  const { MEDIA, DB } = getEnv();
  const kind = mediaKindFromType(file.type);
  const id = createId("asset");
  const ext = file.name.split(".").pop()?.toLowerCase() || "bin";
  const key = `uploads/${kind}/${id}.${ext}`;
  const bytes = await file.arrayBuffer();

  await MEDIA.put(key, bytes, {
    httpMetadata: { contentType: file.type },
    customMetadata: { originalName: file.name, kind },
  });

  await DB.prepare(
    `INSERT INTO assets (id, job_id, kind, r2_key, content_type, size_bytes)
     VALUES (?, ?, ?, ?, ?, ?)`,
  )
    .bind(id, jobId ?? null, kind, key, file.type, file.size)
    .run();

  return { id, key, kind, contentType: file.type, size: file.size };
}

export async function putOutputVideo(jobId: string, body: ArrayBuffer, contentType = "video/mp4") {
  await ensureSchema();
  const { MEDIA, DB } = getEnv();
  const id = createId("out");
  const key = `outputs/${jobId}/${id}.mp4`;

  await MEDIA.put(key, body, {
    httpMetadata: { contentType },
    customMetadata: { jobId, kind: "output" },
  });

  await DB.prepare(
    `INSERT INTO assets (id, job_id, kind, r2_key, content_type, size_bytes)
     VALUES (?, ?, 'output', ?, ?, ?)`,
  )
    .bind(id, jobId, key, contentType, body.byteLength)
    .run();

  return { id, key };
}

export async function getObject(key: string) {
  const { MEDIA } = getEnv();
  return MEDIA.get(key);
}

export function publicMediaPath(key: string) {
  return `/api/media/${key.split("/").map(encodeURIComponent).join("/")}`;
}
