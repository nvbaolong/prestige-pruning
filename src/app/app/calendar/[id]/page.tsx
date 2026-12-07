import React, { Suspense } from "react";
import { buildInitialData } from "@/pwa/data";
import { CalendarDetailClient } from "@/pwa/views/details/CalendarDetailClient";

export function generateStaticParams() {
  const seed = buildInitialData(new Date(2026, 11, 7));
  return seed.calendarEvents.map((ev) => ({ id: ev.id }));
}

export default function CalendarEventDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f8f7f3]" />}>
      <CalendarDetailResolver params={params} />
    </Suspense>
  );
}

async function CalendarDetailResolver({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <CalendarDetailClient id={id} />;
}
