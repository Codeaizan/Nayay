import { StatuteDetailView } from "@/views/browse/StatuteDetailView";

export function generateStaticParams() {
  return [
    { slug: "motor-vehicles-act-1988" },
    { slug: "mva-1988" },
    { slug: "cmvr-1989" },
    { slug: "bns-2023" },
    { slug: "mva-amendment-2019" },
  ];
}

interface StatutePageProps {
  params: Promise<{ slug: string }>;
}

export default async function StatuteDetailPage({ params }: StatutePageProps) {
  const { slug } = await params;
  return <StatuteDetailView slug={slug} />;
}
