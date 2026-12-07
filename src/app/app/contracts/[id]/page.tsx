import React, { Suspense } from "react";
import { buildInitialData } from "@/pwa/data";
import { ContractDetailClient } from "@/pwa/views/details/ContractDetailClient";

export function generateStaticParams() {
  const seed = buildInitialData(new Date(2026, 11, 7));
  return seed.contracts.map((c) => ({ id: c.id }));
}

export default function ContractDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-dvh bg-[#f8f7f3]" />}>
      <ContractDetailResolver params={params} />
    </Suspense>
  );
}

async function ContractDetailResolver({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ContractDetailClient id={id} />;
}
