import React, { Suspense } from "react";
import { buildInitialData } from "@/pwa/data";
import { InboxDetailClient } from "@/pwa/views/details/InboxDetailClient";

export function generateStaticParams() {
  const seed = buildInitialData(new Date(2026, 11, 7));
  return seed.inbox.map((t) => ({ id: t.id }));
}

export default function InboxThreadDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f8f7f3]" />}>
      <InboxDetailResolver params={params} />
    </Suspense>
  );
}

async function InboxDetailResolver({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <InboxDetailClient id={id} />;
}
