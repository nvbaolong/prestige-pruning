import React, { Suspense } from "react";
import { buildInitialData } from "@/pwa/data";
import { AgendaItemDetailClient } from "@/pwa/views/details/AgendaItemDetailClient";

export function generateStaticParams() {
  const seed = buildInitialData(new Date(2026, 11, 7));
  return seed.agenda.map((item) => ({ id: item.id }));
}

export default function AgendaItemDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f8f7f3]" />}>
      <AgendaDetailResolver params={params} />
    </Suspense>
  );
}

async function AgendaDetailResolver({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <AgendaItemDetailClient id={id} />;
}
