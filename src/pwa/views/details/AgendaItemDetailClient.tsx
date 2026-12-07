"use client";

import React from "react";
import { usePwa } from "../../context";
import { DetailPageShell } from "../../components/DetailPageShell";

export function AgendaItemDetailClient({ id }: { id: string }) {
  const { agenda, setAgendaItemStatus, getBusinessById } = usePwa();
  const item = agenda.find((a) => a.id === id);

  if (!item) {
    return (
      <DetailPageShell title="Detail" backTab="home">
        <div className="rounded-[24px] bg-white p-6 text-center border border-black/[0.04]">
          <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
            Item not found
          </p>
        </div>
      </DetailPageShell>
    );
  }

  const biz = getBusinessById(item.businessId);

  return (
    <DetailPageShell
      title={`${item.kind.charAt(0).toUpperCase() + item.kind.slice(1)} Detail`}
      backTab="home"
      businessId={item.businessId}
    >
      <section className="rounded-[26px] bg-white p-5 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-block px-3 py-1 rounded-full text-xs font-semibold uppercase"
            style={{
              backgroundColor: biz.theme.soft,
              color: biz.theme.badgeText,
            }}
          >
            {biz.name} · {item.kind}
          </span>

          {item.priority === "urgent" && item.status !== "done" && (
            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-xs font-bold">
              Urgent
            </span>
          )}
        </div>

        <h2 className="font-outfit text-xl font-semibold text-[var(--ink)] leading-snug">
          {item.title}
        </h2>

        <div className="rounded-2xl bg-[#f7f6f1] p-4 space-y-2.5 text-xs text-[var(--ink)]">
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Date</span>
            <span className="font-semibold">{item.dateISO}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Time</span>
            <span className="font-semibold">
              {item.time}
              {item.endTime ? ` – ${item.endTime}` : ""}
            </span>
          </div>
          {item.clientName && (
            <div className="flex justify-between">
              <span className="text-[var(--slate)]">Client</span>
              <span className="font-semibold">{item.clientName}</span>
            </div>
          )}
          {item.location && (
            <div className="flex justify-between gap-4">
              <span className="text-[var(--slate)] shrink-0">Location</span>
              <span className="font-semibold text-right">{item.location}</span>
            </div>
          )}
          {item.valueLabel && (
            <div className="flex justify-between">
              <span className="text-[var(--slate)]">Value</span>
              <span className="font-outfit font-bold text-sm">
                {item.valueLabel}
              </span>
            </div>
          )}
        </div>

        {item.notes && (
          <div className="rounded-2xl border border-black/[0.06] p-4 text-xs text-[var(--slate)] leading-relaxed">
            {item.notes}
          </div>
        )}
      </section>

      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04]">
        <div className="grid grid-cols-3 gap-2">
          {(["pending", "in_progress", "done"] as const).map((st) => {
            const selected = item.status === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setAgendaItemStatus(item.id, st)}
                className={`py-2.5 rounded-full text-xs font-semibold capitalize border transition ${
                  selected
                    ? "border-transparent shadow-xs"
                    : "border-black/10 text-[var(--slate)]"
                }`}
                style={
                  selected
                    ? {
                        backgroundColor: biz.theme.accent,
                        color: biz.theme.onAccent,
                      }
                    : undefined
                }
              >
                {st.replace("_", " ")}
              </button>
            );
          })}
        </div>
      </section>
    </DetailPageShell>
  );
}
