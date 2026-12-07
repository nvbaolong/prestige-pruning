"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatLocalISO } from "../data";
import { usePwa } from "../context";
import { CalendarEventItem, CalendarSyncSource } from "../types";

const SOURCE_LABELS: Record<CalendarSyncSource, string> = {
  accepted_job: "Booked Job",
  google_calendar: "Google Cal",
  apple_ical: "iCal",
  council_portal: "Council",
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
      clientName: jobClient.trim() || "Direct Booking",
      address: jobSuburb.trim() || "Melbourne NE",
      suburb: jobSuburb.trim() || "Eltham",
      source: jobSource,
      status: "confirmed",
      feeLabel: jobFee.trim() || undefined,
      crewNames: ["Crew Assigned"],
      equipment: ["Standard Fleet"],
      notes: "",
    });
    setJobTitle("");
    setJobClient("");
    setJobSuburb("");
    setNewJobOpen(false);
    setViewScope("day");
  };

  return (
    <div className="space-y-3.5">
      {/* Clean Light-Mode Header & Source Filter */}
      <section className="rounded-[24px] bg-white p-3.5 shadow-[0_6px_22px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-3">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h1 className="font-outfit text-lg font-semibold text-[var(--ink)]">
            Calendar
          </h1>

          <button
            type="button"
            onClick={() => setNewJobOpen(true)}
            className="w-8 h-8 rounded-full font-bold text-base flex items-center justify-center shadow-xs active:scale-95 transition"
            style={{
              backgroundColor: activeWorkspace.theme.accent,
              color: activeWorkspace.theme.onAccent,
            }}
            aria-label="New job"
          >
            +
          </button>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {(
            [
              { id: "all", label: "All" },
              { id: "accepted_job", label: "Jobs" },
              { id: "google_calendar", label: "Google" },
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
                className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold transition ${
                  active ? "" : "bg-[#f6f5f0] text-[var(--slate)]"
                }`}
                style={
                  active
                    ? {
                        backgroundColor: activeWorkspace.theme.soft,
                        color: activeWorkspace.theme.badgeText,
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
      <section className="rounded-[24px] bg-white p-3.5 shadow-[0_6px_22px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-3">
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
              Upcoming ({workspaceEvents.length})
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
              Day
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
                <span className="font-outfit text-sm mt-0.5">
                  {d.getDate()}
                </span>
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

      {/* Clean Minimal Job Cards */}
      <section className="space-y-2.5">
        {displayedEvents.length === 0 ? (
          <div className="rounded-[22px] bg-white p-6 text-center border border-black/[0.04]">
            <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
              No scheduled jobs
            </p>
          </div>
        ) : (
          displayedEvents.map((ev) => {
            const biz = getBusinessById(ev.businessId);
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvent(ev)}
                className="w-full text-left rounded-[24px] bg-white p-4 shadow-[0_6px_20px_rgba(20,39,28,0.035)] border border-black/[0.04] hover:border-black/10 transition space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                      style={{
                        backgroundColor: biz.theme.soft,
                        color: biz.theme.badgeText,
                      }}
                    >
                      {biz.shortName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#f4f3ed] text-[10px] font-semibold text-[var(--slate)]">
                      {SOURCE_LABELS[ev.source]}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                      ev.status === "on_site"
                        ? "bg-emerald-100 text-emerald-800"
                        : ev.status === "completed"
                        ? "bg-neutral-100 text-neutral-600"
                        : ev.status === "tentative"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-[#f4f3ed] text-[var(--ink)]"
                    }`}
                  >
                    {ev.status.replace("_", " ")}
                  </span>
                </div>

                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="font-outfit font-semibold text-[15px] text-[var(--ink)] leading-snug truncate">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-[var(--slate)] mt-0.5 truncate">
                      {parseISO(ev.dateISO).toLocaleDateString("en-AU", {
                        day: "numeric",
                        month: "short",
                      })}{" "}
                      · {ev.startTime}–{ev.endTime} · {ev.suburb}
                    </p>
                  </div>
                  {ev.feeLabel && (
                    <span className="font-outfit font-bold text-sm text-[var(--ink)] shrink-0">
                      {ev.feeLabel}
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </section>

      {/* Job Detail Bottom Sheet (Light Mode) */}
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
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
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
                  <h3 className="font-outfit text-lg font-semibold text-[var(--ink)] mt-1">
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

              <div className="rounded-2xl bg-[#f7f6f1] p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Time</span>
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
                  <span className="text-[var(--slate)]">Address</span>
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
                          ? "border-transparent shadow-xs"
                          : "border-black/10 text-[var(--slate)]"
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
                      {st.replace("_", " ")}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* New Job Modal */}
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
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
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
                  New Job ({selectedDateISO})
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
                placeholder="Job title"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)]"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={jobClient}
                  onChange={(e) => setJobClient(e.target.value)}
                  placeholder="Client"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="text"
                  value={jobSuburb}
                  onChange={(e) => setJobSuburb(e.target.value)}
                  placeholder="Suburb"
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
                <option value="accepted_job">Booked Job</option>
                <option value="google_calendar">Google Calendar</option>
                <option value="apple_ical">Apple iCal</option>
                <option value="council_portal">Council Inspection</option>
              </select>

              <button
                type="submit"
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-xs"
                style={{
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }}
              >
                Save Job
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
