import React, { Suspense } from "react";
import { buildInitialData } from "@/pwa/data";
import { StaffDetailClient } from "@/pwa/views/details/StaffDetailClient";

export function generateStaticParams() {
  const seed = buildInitialData(new Date(2026, 11, 7));
  return seed.staff.map((s) => ({ id: s.id }));
}

export default function StaffDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f8f7f3]" />}>
      <StaffDetailResolver params={params} />
    </Suspense>
  );
}

async function StaffDetailResolver({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <StaffDetailClient id={id} />;
}
