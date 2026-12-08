"use client";

import { useMemo, useRef, useState } from "react";
import {
  Film,
  ImagePlus,
  LoaderCircle,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import {
  ASPECT_RATIOS,
  DURATION,
  MODELS,
  RESOLUTIONS,
  type ModelId,
  type Resolution,
  type VideoMode,
} from "@/lib/constants";

type UploadedAsset = {
  id: string;
  key: string;
  kind: "image" | "video" | "audio";
  previewUrl?: string;
  name: string;
};

type StudioProps = {
  initialMode?: VideoMode;
  title?: string;
  subtitle?: string;
  requireUpload?: boolean;
  accept?: string;
  maxFiles?: number;
};

type GenerateResponse = {
  ok?: boolean;
  error?: string;
  job?: {
    id: string;
    status: string;
    outputUrl?: string | null;
    error?: string | null;
  };
};

export function VideoStudio({
  initialMode = "t2v",
  title = "HappyWan Studio",
  subtitle = "Text, image, and multimodal reference → video with native audio.",
  requireUpload = false,
  accept = "image/*,video/*,audio/*",
  maxFiles = 12,
}: StudioProps) {
  const [mode, setMode] = useState<VideoMode>(initialMode);
  const [model, setModel] = useState<ModelId>("happywan");
  const [prompt, setPrompt] = useState("");
  const [resolution, setResolution] = useState<Resolution>("720p");
  const [aspectRatio, setAspectRatio] = useState("16:9");
  const [duration, setDuration] = useState(DURATION.default);
  const [audio, setAudio] = useState(true);
  const [assets, setAssets] = useState<UploadedAsset[]>([]);
  const [busy, setBusy] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selectedModel = useMemo(
    () => MODELS.find((m) => m.id === model) ?? MODELS[0],
    [model],
  );

  async function uploadFiles(files: FileList | File[]) {
    const list = Array.from(files).slice(0, Math.max(0, maxFiles - assets.length));
    if (!list.length) return;

    setBusy(true);
    setMessage(null);
    try {
      const uploaded: UploadedAsset[] = [];
      for (const file of list) {
        const form = new FormData();
        form.append("file", file);
        const res = await fetch("/api/upload", { method: "POST", body: form });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Upload failed");
        uploaded.push({
          id: data.asset.id,
          key: data.asset.key,
          kind: data.asset.kind,
          name: file.name,
          previewUrl: file.type.startsWith("image/") || file.type.startsWith("video/")
            ? URL.createObjectURL(file)
            : undefined,
        });
      }
      setAssets((prev) => [...prev, ...uploaded]);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setBusy(false);
    }
  }

  async function onGenerate() {
    if (requireUpload && !assets.length) {
      setMessage("Upload at least one media file first.");
      return;
    }
    if (mode === "t2v" && !prompt.trim()) {
      setMessage("Write a prompt to generate a video.");
      return;
    }

    setBusy(true);
    setMessage(null);
    setResultUrl(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode,
          model,
          prompt,
          resolution,
          aspectRatio,
          duration,
          audio,
          inputKeys: assets.map((a) => a.key),
        }),
      });
      const data = (await res.json()) as GenerateResponse;
      if (!res.ok || !data.ok || !data.job) {
        throw new Error(data.error || "Generation failed");
      }
      if (data.job.status === "failed") {
        throw new Error(data.job.error || "Generation failed");
      }
      setResultUrl(data.job.outputUrl || null);
      setMessage(
        data.job.status === "succeeded"
          ? `Job ${data.job.id} succeeded (mock provider until API key is set).`
          : `Job ${data.job.id} submitted (${data.job.status}).`,
      );
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Generation failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="studio" className="panel overflow-hidden">
      <div className="border-b border-white/8 px-5 py-5 sm:px-6">
        <div className="chip mb-3">
          <Sparkles size={14} /> {selectedModel.name}
        </div>
        <h2 className="display text-3xl font-semibold sm:text-4xl">{title}</h2>
        <p className="mt-2 max-w-2xl text-[var(--text-muted)]">{subtitle}</p>
      </div>

      <div className="grid gap-0 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-5 border-b border-white/8 p-5 sm:p-6 lg:border-b-0 lg:border-r">
          <div className="flex flex-wrap gap-2">
            {(
              [
                ["t2v", "Text to Video"],
                ["i2v", "Image to Video"],
                ["r2v", "Multi Reference"],
                ["edit", "Edit"],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                className="chip"
                data-active={mode === id}
                onClick={() => setMode(id)}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="field-label">Model</div>
            <div className="grid gap-2 sm:grid-cols-2">
              {MODELS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setModel(m.id)}
                  className="rounded-2xl border border-white/8 bg-black/20 p-3 text-left transition hover:border-[color-mix(in_srgb,var(--accent)_50%,transparent)]"
                  style={{
                    borderColor:
                      model === m.id
                        ? "color-mix(in srgb, var(--accent) 55%, transparent)"
                        : undefined,
                    background:
                      model === m.id ? "var(--accent-soft)" : undefined,
                  }}
                >
                  <div className="font-semibold">{m.name}</div>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {(mode !== "t2v" || requireUpload) && (
            <div>
              <div className="field-label">
                <span>References</span>
                <span>
                  {assets.length}/{maxFiles}
                </span>
              </div>
              <div
                className="dropzone"
                data-active={dragOver}
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOver(true);
                }}
                onDragLeave={() => setDragOver(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOver(false);
                  if (e.dataTransfer.files?.length) void uploadFiles(e.dataTransfer.files);
                }}
              >
                <Upload className="mx-auto mb-2 opacity-80" size={22} />
                <div className="text-sm text-[var(--text)]">Click or drop media</div>
                <div className="mt-1 text-xs">Images, videos, or audio</div>
                <input
                  ref={inputRef}
                  type="file"
                  className="hidden"
                  multiple
                  accept={accept}
                  onChange={(e) => {
                    if (e.target.files?.length) void uploadFiles(e.target.files);
                    e.currentTarget.value = "";
                  }}
                />
              </div>
              {!!assets.length && (
                <div className="thumb-grid">
                  {assets.map((asset) => (
                    <div key={asset.id} className="thumb">
                      {asset.kind === "image" && asset.previewUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={asset.previewUrl} alt={asset.name} />
                      ) : asset.kind === "video" && asset.previewUrl ? (
                        <video src={asset.previewUrl} muted />
                      ) : (
                        <div className="grid h-full place-items-center text-xs text-[var(--text-muted)]">
                          {asset.kind}
                        </div>
                      )}
                      <button
                        type="button"
                        aria-label={`Remove ${asset.name}`}
                        onClick={() =>
                          setAssets((prev) => prev.filter((a) => a.id !== asset.id))
                        }
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div>
            <div className="field-label">
              <span>Prompt</span>
              <span>{prompt.length}/5000</span>
            </div>
            <textarea
              className="textarea"
              maxLength={5000}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe the scene, camera move, and sound. Reference uploads as Image 1 / Video 1 / Audio 1."
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="field-label">Resolution</div>
              <div className="flex flex-wrap gap-2">
                {RESOLUTIONS.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="chip"
                    data-active={resolution === r}
                    onClick={() => setResolution(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <div className="field-label">Aspect ratio</div>
              <div className="flex flex-wrap gap-2">
                {ASPECT_RATIOS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className="chip"
                    data-active={aspectRatio === r.id}
                    onClick={() => setAspectRatio(r.id)}
                  >
                    {r.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="field-label">
              <span>Duration</span>
              <span>{duration}s</span>
            </div>
            <input
              type="range"
              min={DURATION.min}
              max={DURATION.max}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="w-full accent-[var(--accent)]"
            />
          </div>

          <label className="flex items-center justify-between rounded-2xl border border-white/8 bg-black/20 px-4 py-3 text-sm">
            <span>Generate with audio</span>
            <input
              type="checkbox"
              checked={audio}
              onChange={(e) => setAudio(e.target.checked)}
              className="h-4 w-4 accent-[var(--accent)]"
            />
          </label>

          <button
            type="button"
            className="btn btn-primary w-full"
            disabled={busy}
            onClick={() => void onGenerate()}
          >
            {busy ? <LoaderCircle className="animate-spin" size={18} /> : <Film size={18} />}
            {busy ? "Working…" : "Generate video"}
          </button>
          {message && (
            <p className="text-sm text-[var(--text-muted)]">{message}</p>
          )}
        </div>

        <div className="flex min-h-[360px] flex-col bg-[radial-gradient(circle_at_top,rgba(254,44,85,0.14),transparent_55%),radial-gradient(circle_at_bottom_right,rgba(37,244,238,0.08),transparent_45%),#0a0a0a] p-5 sm:p-6">
          <div className="mb-4 flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <ImagePlus size={16} /> Preview
          </div>
          <div className="panel flex flex-1 flex-col items-center justify-center overflow-hidden p-4">
            {resultUrl ? (
              <div className="w-full space-y-3">
                <video
                  className="aspect-video w-full rounded-xl bg-black"
                  controls
                  src={resultUrl}
                />
                <a className="btn btn-ghost w-full" href={resultUrl} download>
                  Download result
                </a>
              </div>
            ) : (
              <div className="max-w-sm text-center">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                  <Film size={24} />
                </div>
                <h3 className="display text-2xl">Ready when you are</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                  HappyWan can run text-to-video, image-to-video, reference-to-video,
                  edit, and extend — up to 45 seconds with native audio.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
