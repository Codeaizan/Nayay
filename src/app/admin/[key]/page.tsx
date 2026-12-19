import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CorpusDashboard } from "@/views/admin/CorpusDashboard";

export const metadata: Metadata = {
  title: "Corpus administration",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

async function PrivateWorkspace({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  if (!/^[A-Za-z0-9_-]{32}$/.test(key)) notFound();
  const token = (await cookies()).get("nyaya_admin")?.value;
  const backend = process.env.NYAYA_BACKEND_URL || "http://127.0.0.1:8000";
  const response = await fetch(new URL("/_corpus/gate", backend), {
    cache: "no-store",
    headers: { "X-Nyaya-Admin-Key": key, Authorization: token ? "Bearer " + token : "" },
    signal: AbortSignal.timeout(5000),
  }).catch(() => null);
  if (!response?.ok) notFound();
  const { authenticated } = await response.json();
  return <CorpusDashboard endpoint={"/admin/" + key + "/api"} authenticated={authenticated} />;
}

export default function AdminPage({ params }: { params: Promise<{ key: string }> }) {
  return <Suspense fallback={null}><PrivateWorkspace params={params} /></Suspense>;
}
