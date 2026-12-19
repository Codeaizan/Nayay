import { Suspense } from "react";
import { AskView } from "@/views/ask/AskView";

type AskSearchParams = Promise<{ q?: string | string[] }>;

async function AskWorkspace({ searchParams }: { searchParams: AskSearchParams }) {
  const { q } = await searchParams;
  const question = typeof q === "string" ? q.slice(0, 1000) : "";
  return <AskView key={question} initialQuestion={question} />;
}

export default function AskPage({ searchParams }: { searchParams: AskSearchParams }) {
  return (
    <Suspense fallback={<p role="status" className="p-6">Loading NyayaGuide…</p>}>
      <AskWorkspace searchParams={searchParams} />
    </Suspense>
  );
}
