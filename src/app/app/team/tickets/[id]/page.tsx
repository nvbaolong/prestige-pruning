import React, { Suspense } from "react";
import { buildInitialData } from "@/pwa/data";
import { TicketDetailClient } from "@/pwa/views/details/TicketDetailClient";

export function generateStaticParams() {
  const seed = buildInitialData(new Date(2026, 11, 7));
  return seed.tickets.map((t) => ({ id: t.id }));
}

export default function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f8f7f3]" />}>
      <TicketDetailResolver params={params} />
    </Suspense>
  );
}

async function TicketDetailResolver({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <TicketDetailClient id={id} />;
}
