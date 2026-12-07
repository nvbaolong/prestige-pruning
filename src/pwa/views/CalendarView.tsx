"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatLocalISO } from "../data";
import { usePwa } from "../context";
import { CalendarEventItem, CalendarSyncSource } from "../types";

const SOURCE_LABELS: Record<CalendarSyncSource, string> = {
  accepted_job: "Accepted Job",
  google_calendar: "Google Cal",
  apple_ical: "Apple iCal",
  council_portal: "Council Sync",
};

function parseISO(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function CalendarView() {
  const {
    businesses,
    activeBusinessId,
    activeWorkspace,
    todayISO,
    selectedDateISO,
    setSelectedDateISO,
    calendarEvents,
    addCalendarEvent,
    updateCalendarEventStatus,
    syncAllExternalSources,
    isSyncing,
    lastGlobalSyncLabel,
    getBusinessById,
  } = usePwa();

  const [sourceFilter, setSourceFilter] = useState<"all" | CalendarSyncSource>(
    "all"
  );
  const [viewScope, setViewScope] = useState<"day" | "upcoming">("upcoming");
  const [selectedEvent, setSelectedEvent] = useState<CalendarEventItem | null>(
    null
  );
  const [newJobOpen, setNewJobOpen] = useState(false);

  // New Job form
  const [jobTitle, setJobTitle] = useState("");
  const [jobClient, setJobClient] = useState("");
  const [jobSuburb, setJobSuburb] = useState("");
  const [jobFee, setJobFee] = useState("$850");
  const [jobStart, setJobStart] = useState("09:00");
  const [jobEnd, setJobEnd] = useState("12:00");
  const [jobSource, setJobSource] =
    useState<CalendarSyncSource>("accepted_job");
  const [jobBiz, setJobBiz] = useState<string>(
    activeBusinessId === "all" ? "pruning" : activeBusinessId
  );

  // Next 7 days strip
  const stripDates = useMemo(() => {
    const start = parseISO(todayISO);
    return Array.from({ length: 7 }, (_, idx) => {
      return new Date(
        start.getFullYear(),
        start.getMonth(),
        start.getDate() + idx - 1
      );
    });
  }, [todayISO]);

  const workspaceEvents = useMemo(() => {
    return calendarEvents.filter((ev) => {
      if (activeBusinessId !== "all" && ev.businessId !== activeBusinessId)
        return false;
      if (sourceFilter !== "all" && ev.source !== sourceFilter) return false;
      return true;
    });
  }, [calendarEvents, activeBusinessId, sourceFilter]);

  const displayedEvents = useMemo(() => {
    const list =
      viewScope === "day"
        ? workspaceEvents.filter((e) => e.dateISO === selectedDateISO)
        : workspaceEvents;
    return [...list].sort((a, b) =>
      `${a.dateISO}T${a.startTime}`.localeCompare(`${b.dateISO}T${b.startTime}`)
    );
  }, [workspaceEvents, viewScope, selectedDateISO]);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobTitle.trim()) return;
    const bizId = activeBusinessId === "all" ? jobBiz : activeBusinessId;
    addCalendarEvent({
      businessId: bizId,
      dateISO: selectedDateISO,
      startTime: jobStart,
      endTime: jobEnd,
      title: jobTitle.trim(),
      clientName: jobClient.trim() || "Walk-in / Phone Booking",
      address: jobSuburb.trim() || "Melbourne NE",
      suburb: jobSuburb.trim() || "Eltham",
      source: jobSource,
      status: "confirmed",
      feeLabel: jobFee.trim() || undefined,
      crewNames: ["Crew Assigned"],
      equipment: ["Standard Fleet"],
      notes: "Added via Prestige Hub mobile calendar.",
    });
    setJobTitle("");
    setJobClient("");
    setJobSuburb("");
    setNewJobOpen(false);
    setViewScope("day");
  };

  return (
    <div className="space-y-4">
      {/* Sync Header Card */}
      <section
        className="rounded-[28px] p-5 text-white shadow-[0_14px_34px_rgba(20,39,28,0.14)]"
        style={{
          background: `linear-gradient(135deg, ${activeWorkspace.theme.dark} 0%, ${activeWorkspace.theme.darkSecondary} 100%)`,
        }}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.13em] text-white/60 font-semibold">
              Jobs &amp; External Calendars
            </p>
            <h1 className="font-outfit text-xl font-semibold mt-0.5">
              {activeWorkspace.shortName} Schedule
            </h1>
            <p className="text-xs text-white/65 mt-1">{lastGlobalSyncLabel}</p>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={syncAllExternalSources}
              className="h-9 px-3 rounded-full bg-white/12 hover:bg-white/20 text-xs font-semibold text-white inline-flex items-center gap-1.5 transition"
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                className={isSyncing ? "animate-spin" : ""}
              >
                <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                <path d="M21 3v5h-5" />
              </svg>
              <span>{isSyncing ? "Syncing" : "Google Sync"}</span>
            </button>
            <button
              type="button"
              onClick={() => setNewJobOpen(true)}
              className="w-9 h-9 rounded-full font-bold text-base flex items-center justify-center shadow-sm"
              style={{
                backgroundColor: activeWorkspace.theme.accentOnDark,
                color: activeWorkspace.theme.onAccentOnDark,
              }}
              aria-label="Schedule new job"
            >
              +
            </button>
          </div>
        </div>

        {/* Source filter chips */}
        <div className="mt-4 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: "all", label: "All Sources" },
              { id: "accepted_job", label: "Booked Jobs" },
              { id: "google_calendar", label: "Google Cal" },
              { id: "apple_ical", label: "iCal" },
              { id: "council_portal", label: "Council" },
            ] as const
          ).map((src) => {
            const active = sourceFilter === src.id;
            return (
              <button
                key={src.id}
                type="button"
                onClick={() => setSourceFilter(src.id)}
                className={`shrink-0 px-3 py-1 rounded-full text-[11.5px] font-semibold transition ${
                  active ? "" : "bg-white/10 text-white/75 hover:text-white"
                }`}
                style={
                  active
                    ? {
                        backgroundColor: activeWorkspace.theme.accentOnDark,
                        color: activeWorkspace.theme.onAccentOnDark,
                      }
                    : undefined
                }
              >
                {src.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Date Strip + Scope Toggle */}
      <section className="rounded-[24px] bg-white p-3.5 shadow-[0_8px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-3">
        <div className="flex items-center justify-between">
          <div className="inline-flex rounded-full bg-[#f6f5f0] p-1">
            <button
              type="button"
              onClick={() => setViewScope("upcoming")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                viewScope === "upcoming"
                  ? "bg-white shadow-xs text-[var(--ink)]"
                  : "text-[var(--slate)]"
              }`}
            >
              All Upcoming ({workspaceEvents.length})
            </button>
            <button
              type="button"
              onClick={() => setViewScope("day")}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                viewScope === "day"
                  ? "bg-white shadow-xs text-[var(--ink)]"
                  : "text-[var(--slate)]"
              }`}
            >
              Selected Day
            </button>
          </div>

          <span className="text-xs font-medium text-[var(--slate)]">
            {parseISO(selectedDateISO).toLocaleDateString("en-AU", {
              day: "numeric",
              month: "short",
            })}
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {stripDates.map((d) => {
            const iso = formatLocalISO(d);
            const active = iso === selectedDateISO && viewScope === "day";
            const hasJob = workspaceEvents.some((e) => e.dateISO === iso);
            return (
              <button
                key={iso}
                type="button"
                onClick={() => {
                  setSelectedDateISO(iso);
                  setViewScope("day");
                }}
                className={`rounded-2xl py-2 flex flex-col items-center justify-center transition ${
                  active
                    ? "font-bold shadow-xs"
                    : "hover:bg-[#f6f5f0] text-[var(--ink)]"
                }`}
                style={
                  active
                    ? {
                        backgroundColor: activeWorkspace.theme.accent,
                        color: activeWorkspace.theme.onAccent,
                      }
                    : undefined
                }
              >
                <span className="text-[10px] opacity-70">
                  {d.toLocaleDateString("en-AU", { weekday: "narrow" })}
                </span>
                <span className="font-outfit text-sm mt-0.5">{d.getDate()}</span>
                <span
                  className="mt-1 w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: hasJob
                      ? active
                        ? activeWorkspace.theme.onAccent
                        : activeWorkspace.theme.accent
                      : "transparent",
                  }}
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Jobs & Synced Events Cards */}
      <section className="space-y-3">
        {displayedEvents.length === 0 ? (
          <div className="rounded-[24px] bg-white p-8 text-center border border-black/[0.04]">
            <p className="font-outfit font-semibold text-[var(--ink)]">
              No jobs scheduled for this selection
            </p>
            <button
              type="button"
              onClick={() => setViewScope("upcoming")}
              className="mt-3 px-4 py-1.5 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: activeWorkspace.theme.soft,
                color: activeWorkspace.theme.badgeText,
              }}
            >
              View all upcoming jobs
            </button>
          </div>
        ) : (
          displayedEvents.map((ev) => {
            const biz = getBusinessById(ev.businessId);
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvent(ev)}
                className="w-full text-left rounded-[26px] bg-white p-4 shadow-[0_8px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] hover:border-black/10 transition space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10.5px] font-bold"
                      style={{
                        backgroundColor: biz.theme.soft,
                        color: biz.theme.badgeText,
                      }}
                    >
                      {biz.shortName}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#f4f3ed] text-[10.5px] font-semibold text-[var(--slate)]">
                      {SOURCE_LABELS[ev.source]}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold capitalize ${
                      ev.status === "on_site"
                        ? "bg-emerald-100 text-emerald-800"
                        : ev.status === "completed"
                        ? "bg-neutral-200 text-neutral-700"
                        : ev.status === "tentative"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-[#f4f3ed] text-[var(--ink)]"
                    }`}
                  >
                    {ev.status.replace("_", " ")}
                  </span>
                </div>

                <div>
                  <h3 className="font-outfit font-semibold text-base text-[var(--ink)] leading-snug">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-[var(--slate)] mt-0.5">
                    {ev.clientName} · {ev.address}, {ev.suburb}
                  </p>
                </div>

                {/* T-Bike-inspired Metrics Strip */}
                <div className="grid grid-cols-3 gap-2 rounded-2xl bg-[#f6f5f0] p-2.5 text-xs">
                  <div>
                    <p className="text-[10px] text-[var(--slate)]">Date &amp; Time</p>
                    <p className="font-semibold text-[var(--ink)] mt-0.5">
                      {parseISO(ev.dateISO).toLocaleDateString("en-AU", {
                        day: "numeric",
                        month: "short",
                      })}{" "}
                      · {ev.startTime}
                    </p>
                  </div>
                  <div>
                    <p className="text-[10px] text-[var(--slate)]">Crew</p>
                    <p className="font-semibold text-[var(--ink)] mt-0.5 truncate">
                      {ev.crewNames.join(", ")}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-[var(--slate)]">Job Value</p>
                    <p className="font-outfit font-bold text-[var(--ink)] mt-0.5">
                      {ev.feeLabel || "Quoted"}
                    </p>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </section>

      {/* Job Detail Bottom Sheet */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close job detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEvent(null)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] rounded-t-[32px] bg-white p-6 shadow-2xl space-y-4"
              style={{
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--slate)]">
                    {SOURCE_LABELS[selectedEvent.source]} ·{" "}
                    {selectedEvent.dateISO}
                  </span>
                  <h3 className="font-outfit text-xl font-semibold text-[var(--ink)] mt-1">
                    {selectedEvent.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedEvent(null)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              <div className="rounded-2xl bg-[#f6f5f0] p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Window</span>
                  <span className="font-semibold">
                    {selectedEvent.startTime} – {selectedEvent.endTime}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Client</span>
                  <span className="font-semibold">
                    {selectedEvent.clientName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Site Address</span>
                  <span className="font-semibold">
                    {selectedEvent.address}, {selectedEvent.suburb}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Crew</span>
                  <span className="font-semibold">
                    {selectedEvent.crewNames.join(", ")}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold text-[var(--slate)] mb-1.5">
                  Assigned Machinery &amp; Gear
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {selectedEvent.equipment.map((eq) => (
                    <span
                      key={eq}
                      className="px-2.5 py-1 rounded-full bg-[#f4f3ed] text-xs font-medium text-[var(--ink)]"
                    >
                      {eq}
                    </span>
                  ))}
                </div>
              </div>

              <p className="text-xs text-[var(--slate)] leading-relaxed border border-black/[0.06] rounded-2xl p-3">
                {selectedEvent.notes}
              </p>

              <div className="grid grid-cols-3 gap-2">
                {(["confirmed", "on_site", "completed"] as const).map((st) => {
                  const liveStatus =
                    calendarEvents.find((e) => e.id === selectedEvent.id)
                      ?.status || selectedEvent.status;
                  const active = liveStatus === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        updateCalendarEventStatus(selectedEvent.id, st);
                        setSelectedEvent({ ...selectedEvent, status: st });
                      }}
                      className={`py-2.5 rounded-full text-xs font-semibold capitalize border transition ${
                        active
                          ? "border-transparent text-white"
                          : "border-black/10 text-[var(--slate)]"
                      }`}
                      style={
                        active
                          ? { backgroundColor: activeWorkspace.theme.dark }
                          : undefined
                      }
                    >
                      {st.replace("_", " ")}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Schedule New Job Modal */}
      <AnimatePresence>
        {newJobOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close new job"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNewJobOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.form
              onSubmit={handleCreateJob}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] rounded-t-[32px] bg-white p-6 shadow-2xl space-y-3"
              style={{
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                  Book &amp; Sync Job ({selectedDateISO})
                </h3>
                <button
                  type="button"
                  onClick={() => setNewJobOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              {activeBusinessId === "all" && (
                <select
                  value={jobBiz}
                  onChange={(e) => setJobBiz(e.target.value)}
                  className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs font-medium text-[var(--ink)]"
                >
                  {businesses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              )}

              <input
                type="text"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Job title (e.g. Canopy reduction — 2 Spotted Gums)"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)]"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={jobClient}
                  onChange={(e) => setJobClient(e.target.value)}
                  placeholder="Client name"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="text"
                  value={jobSuburb}
                  onChange={(e) => setJobSuburb(e.target.value)}
                  placeholder="Suburb / Street"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="time"
                  value={jobStart}
                  onChange={(e) => setJobStart(e.target.value)}
                  className="rounded-2xl bg-[#f6f5f0] px-3 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="time"
                  value={jobEnd}
                  onChange={(e) => setJobEnd(e.target.value)}
                  className="rounded-2xl bg-[#f6f5f0] px-3 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="text"
                  value={jobFee}
                  onChange={(e) => setJobFee(e.target.value)}
                  placeholder="$ Fee"
                  className="rounded-2xl bg-[#f6f5f0] px-3 py-2.5 text-xs text-[var(--ink)]"
                />
              </div>

              <select
                value={jobSource}
                onChange={(e) =>
                  setJobSource(e.target.value as CalendarSyncSource)
                }
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
              >
                <option value="accepted_job">Accepted Quote (Sync to Google Cal)</option>
                <option value="google_calendar">Google Calendar Event</option>
                <option value="apple_ical">Apple iCal Crew Feed</option>
                <option value="council_portal">Council Inspection Slot</option>
              </select>

              <button
                type="submit"
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-md"
                style={{
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }}
              >
                Save &amp; Sync Calendar
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
