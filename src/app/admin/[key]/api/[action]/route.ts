import { NextRequest, NextResponse } from "next/server";

const actions: Record<string, string> = { login: "POST", logout: "POST", library: "GET", extract: "POST", publish: "POST" };
const privateHeaders = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" };

async function forward(request: NextRequest, context: { params: Promise<{ key: string; action: string }> }) {
  const { key, action } = await context.params;
  const error = (detail: string, status: number) => NextResponse.json({ detail }, { status, headers: privateHeaders });
  if (!/^[A-Za-z0-9_-]{32}$/.test(key) || !Object.hasOwn(actions, action) || actions[action] !== request.method) {
    return error("Not found.", 404);
  }
  const protocol = request.nextUrl.protocol;
  const host = request.headers.get("host") ?? request.nextUrl.host;
  const origin = protocol + "//" + host;
  const fetchSite = request.headers.get("sec-fetch-site");
  if (request.method === "POST" &&
      (request.headers.get("origin") !== origin || (fetchSite && fetchSite !== "same-origin"))) {
    return error("Request origin rejected.", 403);
  }
  const url = new URL("/_corpus/" + action, process.env.NYAYA_BACKEND_URL || "http://127.0.0.1:8000");
  if (action === "extract") url.search = request.nextUrl.search;
  const token = request.cookies.get("nyaya_admin")?.value;
  const headers = new Headers({ "X-Nyaya-Admin-Key": key });
  if (token) headers.set("Authorization", "Bearer " + token);
  const type = request.headers.get("content-type");
  if (type) headers.set("Content-Type", type);
  const init: RequestInit & { duplex?: "half" } = {
    method: request.method, headers, cache: "no-store", signal: AbortSignal.timeout(100_000),
  };
  if (request.body) {
    const limit = action === "extract" ? 20 * 1024 ** 2 : 2 * 1024 ** 2;
    if (Number(request.headers.get("content-length")) > limit) return error("Upload is too large.", 413);
    init.body = request.body;
    init.duplex = "half";
  }
  try {
    const upstream = await fetch(url, init);
    const data = await upstream.json();
    const options = { path: "/admin/" + key, secure: protocol === "https:", httpOnly: true, sameSite: "strict" as const };
    if (action === "login" && upstream.ok) {
      const response = NextResponse.json({ ok: true }, { headers: privateHeaders });
      response.cookies.set("nyaya_admin", data.token, { ...options, maxAge: data.maxAge });
      return response;
    }
    const response = NextResponse.json(data, { status: upstream.status, headers: privateHeaders });
    if ((action === "logout" && upstream.ok) || (action !== "login" && upstream.status === 401)) {
      response.cookies.set("nyaya_admin", "", { ...options, maxAge: 0 });
    }
    return response;
  } catch {
    return error("The local corpus service is unavailable.", 503);
  }
}

export const GET = forward;
export const POST = forward;
