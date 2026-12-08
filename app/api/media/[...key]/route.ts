import { getObject } from "@/lib/r2";

export const runtime = "edge";

export async function GET(
  _request: Request,
  context: { params: Promise<{ key: string[] }> },
) {
  const { key: parts } = await context.params;
  const key = parts.map(decodeURIComponent).join("/");
  if (!key || key.includes("..")) {
    return new Response("Bad request", { status: 400 });
  }

  const object = await getObject(key);
  if (!object) {
    return new Response("Not found", { status: 404 });
  }

  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set("etag", object.httpEtag);
  headers.set("cache-control", "public, max-age=31536000, immutable");

  return new Response(object.body, { headers });
}
