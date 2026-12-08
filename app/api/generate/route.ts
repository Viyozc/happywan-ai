import {
  ASPECT_RATIOS,
  DURATION,
  MODELS,
  RESOLUTIONS,
  type ModelId,
  type Resolution,
  type VideoMode,
} from "@/lib/constants";
import { createJob } from "@/lib/jobs";
import { runHappyWanJob } from "@/lib/happywan";
import { publicMediaPath } from "@/lib/r2";

export const runtime = "edge";

const MODES: VideoMode[] = ["t2v", "i2v", "r2v", "edit", "extend"];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const mode = String(body.mode || "") as VideoMode;
    const model = String(body.model || "happywan") as ModelId;
    const prompt = String(body.prompt || "").trim();
    const resolution = String(body.resolution || "720p") as Resolution;
    const aspectRatio = String(body.aspectRatio || "16:9");
    const duration = Number(body.duration ?? DURATION.default);
    const audio = body.audio !== false;
    const inputKeys = Array.isArray(body.inputKeys)
      ? body.inputKeys.filter((k): k is string => typeof k === "string")
      : [];

    if (!MODES.includes(mode)) {
      return Response.json({ error: "Invalid mode" }, { status: 400 });
    }
    if (!MODELS.some((m) => m.id === model)) {
      return Response.json({ error: "Invalid model" }, { status: 400 });
    }
    if (mode === "t2v" && !prompt) {
      return Response.json({ error: "Prompt is required for text-to-video" }, { status: 400 });
    }
    if ((mode === "i2v" || mode === "r2v" || mode === "edit" || mode === "extend") && !inputKeys.length) {
      return Response.json({ error: "At least one media input is required" }, { status: 400 });
    }
    if (!RESOLUTIONS.includes(resolution)) {
      return Response.json({ error: "Invalid resolution" }, { status: 400 });
    }
    if (!ASPECT_RATIOS.some((r) => r.id === aspectRatio)) {
      return Response.json({ error: "Invalid aspect ratio" }, { status: 400 });
    }
    if (!Number.isFinite(duration) || duration < DURATION.min || duration > DURATION.max) {
      return Response.json(
        { error: `Duration must be between ${DURATION.min} and ${DURATION.max} seconds` },
        { status: 400 },
      );
    }

    const job = await createJob({
      mode,
      model,
      prompt,
      negativePrompt: typeof body.negativePrompt === "string" ? body.negativePrompt : "",
      resolution,
      aspectRatio,
      duration,
      audio,
      inputKeys,
    });

    const result = await runHappyWanJob(job);

    return Response.json({
      ok: true,
      job: {
        ...result,
        outputUrl: result.output_key ? publicMediaPath(result.output_key) : null,
      },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Generate failed";
    return Response.json({ error: message }, { status: 500 });
  }
}
