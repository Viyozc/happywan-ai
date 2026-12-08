import { putUpload } from "@/lib/r2";

export const runtime = "edge";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) {
      return Response.json({ error: "file is required" }, { status: 400 });
    }
    const jobId = form.get("jobId");
    const uploaded = await putUpload(
      file,
      typeof jobId === "string" && jobId ? jobId : undefined,
    );
    return Response.json({ ok: true, asset: uploaded });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Upload failed";
    return Response.json({ error: message }, { status: 400 });
  }
}
