"use client";

import React from "react";
import { usePwa } from "../../context";
import { CalendarSyncSource } from "../../types";
import { DetailPageShell } from "../../components/DetailPageShell";

const SOURCE_LABELS: Record<CalendarSyncSource, string> = {
  accepted_job: "Booked Job",
  google_calendar: "Google Cal",
  apple_ical: "iCal",
  council_portal: "Council",
};

export function CalendarDetailClient({ id }: { id: string }) {
  const { calendarEvents, updateCalendarEventStatus, getBusinessById } =
    usePwa();
  const ev = calendarEvents.find((e) => e.id === id);

  if (!ev) {
    return (
      <DetailPageShell title="Job Detail" backTab="calendar">
        <div className="rounded-[24px] bg-white p-6 text-center border border-black/[0.04]">
          <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
            Job not found
          </p>
        </div>
      </DetailPageShell>
    );
  }

  const biz = getBusinessById(ev.businessId);

  return (
    <DetailPageShell
      title="Job Detail"
      backTab="calendar"
      businessId={ev.businessId}
    >
      <section className="rounded-[26px] bg-white p-5 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span
              className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: biz.theme.soft,
                color: biz.theme.badgeText,
              }}
            >
              {biz.shortName}
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-[#f4f3ed] text-xs font-semibold text-[var(--slate)]">
              {SOURCE_LABELS[ev.source]}
            </span>
          </div>

          {ev.feeLabel && (
            <span className="font-outfit font-bold text-base text-[var(--ink)]">
              {ev.feeLabel}
            </span>
          )}
        </div>

        <h2 className="font-outfit text-xl font-semibold text-[var(--ink)] leading-snug">
          {ev.title}
        </h2>

        <div className="rounded-2xl bg-[#f7f6f1] p-4 space-y-2.5 text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Date</span>
            <span className="font-semibold">{ev.dateISO}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Time</span>
            <span className="font-semibold">
              {ev.startTime} – {ev.endTime}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Client</span>
            <span className="font-semibold">{ev.clientName}</span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-[var(--slate)] shrink-0">Address</span>
            <span className="font-semibold text-right">
              {ev.address}, {ev.suburb}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-[var(--slate)] shrink-0">Crew</span>
            <span className="font-semibold text-right">
              {ev.crewNames.join(", ")}
            </span>
          </div>
        </div>

        {ev.equipment.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {ev.equipment.map((eq) => (
              <span
                key={eq}
                className="px-3 py-1 rounded-full bg-[#f4f3ed] text-xs font-medium text-[var(--ink)]"
              >
                {eq}
              </span>
            ))}
          </div>
        )}

        {ev.notes && (
          <div className="rounded-2xl border border-black/[0.06] p-3.5 text-xs text-[var(--slate)] leading-relaxed">
            {ev.notes}
          </div>
        )}
      </section>

      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04]">
        <div className="grid grid-cols-3 gap-2">
          {(["confirmed", "on_site", "completed"] as const).map((st) => {
            const active = ev.status === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => updateCalendarEventStatus(ev.id, st)}
                className={`py-2.5 rounded-full text-xs font-semibold capitalize border transition ${
                  active
                    ? "border-transparent shadow-xs"
                    : "border-black/10 text-[var(--slate)]"
                }`}
                style={
                  active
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
