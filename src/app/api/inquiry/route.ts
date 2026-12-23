import { siteConfig } from "@/data/site";
import { formatBrief, parseInquiry } from "@/lib/inquiry";
import { createHash } from "node:crypto";

const clients = new Map<string, number[]>();
function allow(ip: string) {
  const now = Date.now();
  const times = (clients.get(ip) ?? []).filter(t => t > now - 60000);
  if (times.length >= 4) return false;
  if (clients.size >= 2048) clients.delete(clients.keys().next().value!);
  clients.set(ip, [...times, now]);
  return true;
}
function result(status: number) {
  return Response.json({ ok: status === 200 }, { status, headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request) {
  if (request.headers.get("origin") !== new URL(request.url).origin) return result(403);
  if (request.headers.get("content-type")?.split(";")[0] !== "application/json") return result(415);
  const size = Number(request.headers.get("content-length"));
  if (size > 20000) return result(413);
  const reader = request.body?.getReader();
  if (!reader) return result(400);
  const body = new Uint8Array(20000);
  let length = 0;
  let inquiry;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      if (length + value.byteLength > body.byteLength) {
        await reader.cancel();
        return result(413);
      }
      body.set(value, length);
      length += value.byteLength;
    }
    inquiry = parseInquiry(JSON.parse(new TextDecoder().decode(body.subarray(0, length))));
  } catch {
    return result(400);
  }
  if (!inquiry) return result(400);
  const key = process.env.RESEND_API_KEY;
  const from = process.env.INQUIRY_FROM;
  if (!key || !from || process.env.NEXT_PUBLIC_REVIEW === "1") return result(503);
  const ip = request.headers.get("x-vercel-forwarded-for") || request.headers.get("x-real-ip") || "local";
  if (!allow(ip)) return result(429);
  const text = formatBrief(inquiry);
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + key,
        "Idempotency-Key": "brief-" + createHash("sha256").update(text).digest("hex"),
      },
      body: JSON.stringify({
        from, to: [siteConfig.email], reply_to: inquiry.email,
        subject: "23 Films — New project inquiry", text,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!response.ok || !(await response.json()).id) return result(502);
    return result(200);
  } catch {
    return result(502);
  }
}
