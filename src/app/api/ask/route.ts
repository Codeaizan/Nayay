export async function POST(request: Request) {
  let query: unknown;
  try {
    query = await request.json();
  } catch {
    return Response.json({ error: "Expected a JSON request." }, { status: 400 });
  }

  const backend = process.env.NYAYA_BACKEND_URL || "http://127.0.0.1:8000";
  try {
    const upstream = await fetch(new URL("/ask", backend), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(query),
      cache: "no-store",
      signal: AbortSignal.timeout(100_000),
    });
    if (!upstream.ok) {
      const status = upstream.status === 422 ? 422 : 503;
      return Response.json({ error: status === 422 ? "Invalid question or context." : "Legal search unavailable." }, { status });
    }
    return Response.json(await upstream.json(), {
      headers: { "Cache-Control": "no-store" },
    });
  } catch {
    return Response.json({ error: "Legal search unavailable." }, { status: 503 });
  }
}
