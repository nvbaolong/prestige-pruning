"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { formatLocalISO } from "../data";
import { usePwa } from "../context";
import {
  AgendaItem,
  AgendaItemKind,
  BusinessOperationalMode,
} from "../types";

const WEEKDAY_SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function parseISODate(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

function getWeekDates(selectedISO: string): Date[] {
  const d = parseISODate(selectedISO);
  const day = d.getDay(); // 0 Sun .. 6 Sat
  const diffToMonday = day === 0 ? -6 : 1 - day;
  const monday = new Date(d.getFullYear(), d.getMonth(), d.getDate() + diffToMonday);
  return Array.from({ length: 7 }, (_, i) => {
    return new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
  });
}

function getMonthGrid(year: number, month: number): (Date | null)[] {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const startOffset = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
  const cells: (Date | null)[] = [];
  for (let i = 0; i < startOffset; i++) cells.push(null);
  for (let d = 1; d <= lastDay.getDate(); d++) {
    cells.push(new Date(year, month, d));
  }
  return cells;
}

const MODE_LABELS: { id: BusinessOperationalMode; label: string }[] = [
  { id: "all_activity", label: "All State" },
  { id: "urgent_todo", label: "Action / To-Do" },
  { id: "on_site_focus", label: "On-Site Jobs" },
  { id: "client_intake", label: "Comms & Meet" },
];

const KIND_TABS: { id: "all" | AgendaItemKind; label: string }[] = [
  { id: "all", label: "All" },
  { id: "task", label: "Tasks" },
  { id: "job", label: "Jobs" },
  { id: "meeting", label: "Meetings" },
  { id: "email", label: "Emails" },
];

export function HomeView() {
  const {
    businesses,
    activeBusinessId,
    activeWorkspace,
    todayISO,
    selectedDateISO,
    setSelectedDateISO,
    operationalMode,
    setOperationalMode,
    cycleBusinessStatusLabel,
    agenda,
    toggleAgendaStatus,
    setAgendaItemStatus,
    addAgendaItem,
    getBusinessById,
    getWorkspaceCounts,
  } = usePwa();

  const [monthExpanded, setMonthExpanded] = useState(false);
  const [kindFilter, setKindFilter] = useState<"all" | AgendaItemKind>("all");
  const [activeItem, setActiveItem] = useState<AgendaItem | null>(null);
  const [addingModal, setAddingModal] = useState(false);

  // Quick add state
  const [newKind, setNewKind] = useState<AgendaItemKind>("task");
  const [newTitle, setNewTitle] = useState("");
  const [newSubtitle, setNewSubtitle] = useState("");
  const [newTime, setNewTime] = useState("11:00");
  const [newLocation, setNewLocation] = useState("");
  const [newBiz, setNewBiz] = useState<string>(
    activeBusinessId === "all" ? "pruning" : activeBusinessId
  );

  const selectedDateObj = useMemo(
    () => parseISODate(selectedDateISO),
    [selectedDateISO]
  );
  const weekDates = useMemo(
    () => getWeekDates(selectedDateISO),
    [selectedDateISO]
  );
  const monthCells = useMemo(
    () =>
      getMonthGrid(selectedDateObj.getFullYear(), selectedDateObj.getMonth()),
    [selectedDateObj]
  );

  // Items matching workspace
  const workspaceAgenda = useMemo(() => {
    return agenda.filter(
      (item) =>
        activeBusinessId === "all" || item.businessId === activeBusinessId
    );
  }, [agenda, activeBusinessId]);

  // Count dots per date for calendar
  const countsByDate = useMemo(() => {
    const map: Record<string, { total: number; colors: string[] }> = {};
    for (const item of workspaceAgenda) {
      if (!map[item.dateISO]) {
        map[item.dateISO] = { total: 0, colors: [] };
      }
      map[item.dateISO].total += 1;
      const color = getBusinessById(item.businessId).theme.accent;
      if (!map[item.dateISO].colors.includes(color)) {
        map[item.dateISO].colors.push(color);
      }
    }
    return map;
  }, [workspaceAgenda, getBusinessById]);

  // Selected day's items filtered by business state mode + kind tab
  const dayItemsAll = useMemo(() => {
    return workspaceAgenda
      .filter((i) => i.dateISO === selectedDateISO)
      .sort((a, b) => a.time.localeCompare(b.time));
  }, [workspaceAgenda, selectedDateISO]);

  const filteredDayItems = useMemo(() => {
    return dayItemsAll.filter((item) => {
      if (kindFilter !== "all" && item.kind !== kindFilter) return false;

      if (operationalMode === "urgent_todo") {
        return (
          item.status !== "done" &&
          (item.kind === "task" ||
            item.kind === "email" ||
            item.priority === "urgent" ||
            item.priority === "high")
        );
      }
      if (operationalMode === "on_site_focus") {
        return item.kind === "job" || item.priority === "urgent";
      }
      if (operationalMode === "client_intake") {
        return item.kind === "meeting" || item.kind === "email";
      }
      return true;
    });
  }, [dayItemsAll, kindFilter, operationalMode]);

  const counts = getWorkspaceCounts(activeBusinessId);
  const dayJobCount = dayItemsAll.filter((i) => i.kind === "job").length;
  const dayDoneCount = dayItemsAll.filter((i) => i.status === "done").length;

  const shiftDate = (days: number) => {
    const d = parseISODate(selectedDateISO);
    const next = new Date(d.getFullYear(), d.getMonth(), d.getDate() + days);
    setSelectedDateISO(formatLocalISO(next));
  };

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const bizToUse =
      activeBusinessId === "all" ? newBiz : activeBusinessId;
    addAgendaItem({
      businessId: bizToUse,
      dateISO: selectedDateISO,
      time: newTime || "10:00",
      kind: newKind,
      title: newTitle.trim(),
      subtitle:
        newSubtitle.trim() ||
        `${getBusinessById(bizToUse).name} · Scheduled mobile entry`,
      location: newLocation.trim() || undefined,
      priority: "normal",
      status: "pending",
      sourceLabel: "Prestige Hub",
    });
    setNewTitle("");
    setNewSubtitle("");
    setNewLocation("");
    setAddingModal(false);
  };

  return (
    <div className="space-y-4">
      {/* Hero Dark Workspace Summary Card (EcoTrack style) */}
      <motion.section
        layout
        className="relative overflow-hidden rounded-[28px] p-5 text-white shadow-[0_16px_38px_rgba(20,39,28,0.16)] transition-colors duration-500"
        style={{
          background: `linear-gradient(135deg, ${activeWorkspace.theme.dark} 0%, ${activeWorkspace.theme.darkSecondary} 100%)`,
        }}
      >
        {/* Decorative soft radial glow inside hero card */}
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-2xl opacity-35"
          style={{ backgroundColor: activeWorkspace.theme.accentOnDark }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => cycleBusinessStatusLabel(activeBusinessId)}
            className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/18 px-3 py-1 text-[11.5px] font-medium text-white/90 transition backdrop-blur-xs"
            title="Tap to switch workspace operational focus"
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ backgroundColor: activeWorkspace.theme.accentOnDark }}
            />
            <span className="truncate max-w-[230px]">
              {activeWorkspace.operationalStatusLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setNewBiz(
                activeBusinessId === "all" ? "pruning" : activeBusinessId
              );
              setAddingModal(true);
            }}
            className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-base shadow-sm active:scale-95 transition"
            style={{
              backgroundColor: activeWorkspace.theme.accentOnDark,
              color: activeWorkspace.theme.onAccentOnDark,
            }}
            aria-label="Quick add task or job"
          >
            +
          </button>
        </div>

        <div className="relative z-10 mt-4 flex items-end justify-between gap-3">
          <div>
            <p className="text-xs text-white/65 font-medium">
              {activeWorkspace.name} · Daily Pulse
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="font-outfit text-4xl font-semibold tracking-tight">
                {dayItemsAll.length}
              </span>
              <span className="text-sm text-white/75 font-medium">
                scheduled · {counts.todoCount} open to-dos
              </span>
            </div>
          </div>

          <div className="text-right">
            <span
              className="inline-block rounded-2xl px-3 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: "rgba(255,255,255,0.12)",
                color: activeWorkspace.theme.accentOnDark,
              }}
            >
              {dayJobCount} job{dayJobCount !== 1 ? "s" : ""} · {dayDoneCount} done
            </span>
          </div>
        </div>

        {/* Workspace State Filter Pills inside Hero Card */}
        <div className="relative z-10 mt-4 pt-3.5 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {MODE_LABELS.map((m) => {
            const active = operationalMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setOperationalMode(m.id)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-[11.5px] font-semibold transition ${
                  active
                    ? "shadow-xs"
                    : "bg-white/8 text-white/70 hover:bg-white/14 hover:text-white"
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
                {m.label}
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* Interactive Calendar Card */}
      <section className="rounded-[26px] bg-white p-4 shadow-[0_8px_28px_rgba(20,39,28,0.04)] border border-black/[0.04]">
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex items-center gap-2">
            <h2 className="font-outfit font-semibold text-base text-[var(--ink)]">
              {selectedDateObj.toLocaleDateString("en-AU", {
                month: "long",
                year: "numeric",
              })}
            </h2>
            {selectedDateISO !== todayISO && (
              <button
                type="button"
                onClick={() => setSelectedDateISO(todayISO)}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                style={{
                  backgroundColor: activeWorkspace.theme.soft,
                  color: activeWorkspace.theme.badgeText,
                }}
              >
                Today
              </button>
            )}
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => shiftDate(monthExpanded ? -30 : -7)}
              className="w-8 h-8 rounded-full bg-[#f6f5f0] hover:bg-black/[0.07] flex items-center justify-center text-[var(--ink)]"
              aria-label="Previous period"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => shiftDate(monthExpanded ? 30 : 7)}
              className="w-8 h-8 rounded-full bg-[#f6f5f0] hover:bg-black/[0.07] flex items-center justify-center text-[var(--ink)]"
              aria-label="Next period"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setMonthExpanded((v) => !v)}
              className="ml-1 px-2.5 h-8 rounded-full bg-[#f6f5f0] hover:bg-black/[0.07] text-[11.5px] font-semibold text-[var(--ink)] flex items-center gap-1"
            >
              <span>{monthExpanded ? "Week" : "Month"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.3"
                className={`transition-transform ${monthExpanded ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Weekday Header */}
        <div className="grid grid-cols-7 gap-1 text-center mb-1.5">
          {WEEKDAY_SHORT.map((wd) => (
            <span
              key={wd}
              className="text-[11px] font-medium text-[var(--slate)]"
            >
              {wd}
            </span>
          ))}
        </div>

        {/* Week Strip or Full Month Grid */}
        {!monthExpanded ? (
          <div className="grid grid-cols-7 gap-1.5">
            {weekDates.map((d) => {
              const iso = formatLocalISO(d);
              const isSelected = iso === selectedDateISO;
              const isToday = iso === todayISO;
              const meta = countsByDate[iso];

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelectedDateISO(iso)}
                  className={`flex flex-col items-center justify-center rounded-2xl py-2.5 transition-all ${
                    isSelected
                      ? "shadow-sm font-semibold"
                      : isToday
                      ? "bg-[#f4f3ed] font-semibold text-[var(--ink)]"
                      : "hover:bg-[#f6f5f0] text-[var(--ink)]"
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: activeWorkspace.theme.accent,
                          color: activeWorkspace.theme.onAccent,
                        }
                      : undefined
                  }
                >
                  <span className="font-outfit text-sm leading-none">
                    {d.getDate()}
                  </span>
                  <div className="mt-1.5 flex items-center gap-0.5 h-1.5">
                    {meta ? (
                      meta.colors.slice(0, 3).map((c, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 h-1.5 rounded-full"
                          style={{
                            backgroundColor: isSelected
                              ? activeWorkspace.theme.onAccent
                              : c,
                          }}
                        />
                      ))
                    ) : (
                      <span className="w-1 h-1 rounded-full bg-transparent" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-1">
            {monthCells.map((d, index) => {
              if (!d) return <div key={`empty-${index}`} className="h-10" />;
              const iso = formatLocalISO(d);
              const isSelected = iso === selectedDateISO;
              const isToday = iso === todayISO;
              const meta = countsByDate[iso];

              return (
                <button
                  key={iso}
                  type="button"
                  onClick={() => setSelectedDateISO(iso)}
                  className={`h-10 rounded-xl flex flex-col items-center justify-center text-xs transition ${
                    isSelected
                      ? "font-bold shadow-xs"
                      : isToday
                      ? "bg-[#f3f1ea] font-semibold text-[var(--ink)]"
                      : "hover:bg-[#f6f5f0] text-[var(--ink)]"
                  }`}
                  style={
                    isSelected
                      ? {
                          backgroundColor: activeWorkspace.theme.accent,
                          color: activeWorkspace.theme.onAccent,
                        }
                      : undefined
                  }
                >
                  <span>{d.getDate()}</span>
                  {meta && (
                    <span
                      className="mt-0.5 w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: isSelected
                          ? activeWorkspace.theme.onAccent
                          : meta.colors[0],
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Segmented Type Filter Bar (Tasks, Jobs, Meetings, Emails) */}
      <div className="rounded-full bg-white p-1 border border-black/[0.05] shadow-xs flex items-center justify-between gap-1 overflow-x-auto no-scrollbar">
        {KIND_TABS.map((tab) => {
          const active = kindFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setKindFilter(tab.id)}
              className={`flex-1 py-1.5 px-3 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                active
                  ? "shadow-xs"
                  : "text-[var(--slate)] hover:text-[var(--ink)]"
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
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Daily Agenda Stream */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <h3 className="font-outfit font-semibold text-[15px] text-[var(--ink)]">
            {selectedDateISO === todayISO
              ? "Today's Schedule & To-Dos"
              : selectedDateObj.toLocaleDateString("en-AU", {
                  weekday: "short",
                  day: "numeric",
                  month: "short",
                })}
          </h3>
          <span className="text-xs text-[var(--slate)]">
            {filteredDayItems.length} item{filteredDayItems.length !== 1 ? "s" : ""}
          </span>
        </div>

        {filteredDayItems.length === 0 ? (
          <div className="rounded-[24px] bg-white p-7 text-center border border-black/[0.04]">
            <p className="font-outfit font-semibold text-[var(--ink)]">
              No matching items on this day
            </p>
            <p className="text-xs text-[var(--slate)] mt-1">
              Switch filter state above or tap + to schedule a task, meeting, or job.
            </p>
            <button
              type="button"
              onClick={() => {
                setOperationalMode("all_activity");
                setKindFilter("all");
              }}
              className="mt-3 px-4 py-1.5 rounded-full text-xs font-semibold"
              style={{
                backgroundColor: activeWorkspace.theme.soft,
                color: activeWorkspace.theme.badgeText,
              }}
            >
              Show all items
            </button>
          </div>
        ) : (
          filteredDayItems.map((item) => {
            const biz = getBusinessById(item.businessId);
            const isDone = item.status === "done";

            return (
              <motion.div
                layout
                key={item.id}
                className={`rounded-[24px] p-4 border transition-all ${
                  isDone
                    ? "bg-white/65 border-black/[0.03] opacity-70"
                    : item.priority === "urgent"
                    ? "bg-white border-black/[0.08] shadow-[0_8px_26px_rgba(20,39,28,0.06)]"
                    : "bg-white border-black/[0.04] shadow-[0_6px_20px_rgba(20,39,28,0.035)]"
                }`}
              >
                <div className="flex items-start gap-3">
                  {/* Interactive Checkbox / Kind Icon */}
                  <button
                    type="button"
                    onClick={() => toggleAgendaStatus(item.id)}
                    aria-label={`Mark ${item.title} as ${isDone ? "pending" : "done"}`}
                    className="mt-0.5 w-10 h-10 rounded-2xl shrink-0 flex items-center justify-center transition active:scale-90"
                    style={{
                      backgroundColor: isDone ? biz.theme.accent : biz.theme.soft,
                      color: isDone ? biz.theme.onAccent : biz.theme.badgeText,
                    }}
                  >
                    {isDone ? (
                      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    ) : (
                      <AgendaKindIcon kind={item.kind} />
                    )}
                  </button>

                  {/* Body */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveItem(item)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setActiveItem(item);
                    }}
                    className="min-w-0 flex-1 cursor-pointer"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--slate)]">
                          {item.time}
                          {item.endTime ? ` – ${item.endTime}` : ""}
                        </span>
                        <span
                          className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wide"
                          style={{
                            backgroundColor: biz.theme.soft,
                            color: biz.theme.badgeText,
                          }}
                        >
                          {activeBusinessId === "all"
                            ? `${biz.shortName} · ${item.kind}`
                            : item.kind}
                        </span>
                        {item.priority === "urgent" && !isDone && (
                          <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                            Urgent
                          </span>
                        )}
                      </div>

                      {item.valueLabel && (
                        <span className="text-xs font-outfit font-bold text-[var(--ink)]">
                          {item.valueLabel}
                        </span>
                      )}
                    </div>

                    <p
                      className={`mt-1 font-outfit font-semibold text-[15px] leading-snug ${
                        isDone
                          ? "line-through text-[var(--slate)]"
                          : "text-[var(--ink)]"
                      }`}
                    >
                      {item.title}
                    </p>
                    <p className="text-xs text-[var(--slate)] mt-0.5 line-clamp-1">
                      {item.subtitle}
                    </p>

                    {(item.location || item.sourceLabel) && (
                      <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px] text-[var(--slate)]">
                        {item.location && (
                          <span className="inline-flex items-center gap-1 truncate max-w-[210px]">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                            {item.location}
                          </span>
                        )}
                        {item.sourceLabel && (
                          <span className="px-2 py-0.5 rounded-md bg-[#f4f3ed] text-[10.5px] font-medium">
                            {item.sourceLabel}
                          </span>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })
        )}
      </section>

      {/* Item Detail Bottom Sheet */}
      <AnimatePresence>
        {activeItem && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close detail"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveItem(null)}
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
              <div className="w-10 h-1 rounded-full bg-black/15 mx-auto -mt-1" />
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase"
                    style={{
                      backgroundColor: getBusinessById(activeItem.businessId).theme
                        .soft,
                      color: getBusinessById(activeItem.businessId).theme.badgeText,
                    }}
                  >
                    {getBusinessById(activeItem.businessId).name} ·{" "}
                    {activeItem.kind}
                  </span>
                  <h3 className="font-outfit text-xl font-semibold text-[var(--ink)] mt-1.5">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveItem(null)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center text-[var(--slate)]"
                >
                  ×
                </button>
              </div>

              <div className="rounded-2xl bg-[#f6f5f0] p-3.5 space-y-2 text-xs text-[var(--ink)]">
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Time</span>
                  <span className="font-semibold">
                    {activeItem.time}
                    {activeItem.endTime ? ` – ${activeItem.endTime}` : ""} (
                    {activeItem.dateISO})
                  </span>
                </div>
                {activeItem.clientName && (
                  <div className="flex justify-between">
                    <span className="text-[var(--slate)]">Client</span>
                    <span className="font-semibold">{activeItem.clientName}</span>
                  </div>
                )}
                {activeItem.location && (
                  <div className="flex justify-between">
                    <span className="text-[var(--slate)]">Location</span>
                    <span className="font-semibold text-right">
                      {activeItem.location}
                    </span>
                  </div>
                )}
                {activeItem.valueLabel && (
                  <div className="flex justify-between">
                    <span className="text-[var(--slate)]">Value</span>
                    <span className="font-bold">{activeItem.valueLabel}</span>
                  </div>
                )}
              </div>

              {activeItem.notes && (
                <p className="text-xs text-[var(--slate)] leading-relaxed bg-white border border-black/[0.06] rounded-2xl p-3.5">
                  {activeItem.notes}
                </p>
              )}

              {/* Status Switcher */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {(["pending", "in_progress", "done"] as const).map((st) => {
                  const current =
                    agenda.find((a) => a.id === activeItem.id)?.status ||
                    activeItem.status;
                  const selected = current === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setAgendaItemStatus(activeItem.id, st);
                        setActiveItem({ ...activeItem, status: st });
                      }}
                      className={`py-2.5 rounded-full text-xs font-semibold capitalize border transition ${
                        selected
                          ? "border-transparent shadow-xs"
                          : "border-black/10 text-[var(--slate)]"
                      }`}
                      style={
                        selected
                          ? {
                              backgroundColor: activeWorkspace.theme.dark,
                              color: "#ffffff",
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

      {/* Quick Add Task / Job / Meeting / Email Sheet */}
      <AnimatePresence>
        {addingModal && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAddingModal(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.form
              onSubmit={handleCreateItem}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] rounded-t-[32px] bg-white p-6 shadow-2xl space-y-3.5"
              style={{
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                  Add to {selectedDateISO}
                </h3>
                <button
                  type="button"
                  onClick={() => setAddingModal(false)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-4 gap-1.5 rounded-full bg-[#f6f5f0] p-1">
                {(["task", "job", "meeting", "email"] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setNewKind(k)}
                    className={`py-1.5 rounded-full text-xs font-semibold capitalize transition ${
                      newKind === k ? "bg-white shadow-xs text-[var(--ink)]" : "text-[var(--slate)]"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>

              {activeBusinessId === "all" && (
                <select
                  value={newBiz}
                  onChange={(e) => setNewBiz(e.target.value)}
                  className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs font-medium text-[var(--ink)] focus:outline-none"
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
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Title (e.g. Inspect Red Gum in Eltham)"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:outline-none"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)] focus:outline-none"
                />
                <input
                  type="text"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  placeholder="Suburb / Location"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:outline-none"
                />
              </div>

              <input
                type="text"
                value={newSubtitle}
                onChange={(e) => setNewSubtitle(e.target.value)}
                placeholder="Notes or crew details"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:outline-none"
              />

              <button
                type="submit"
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-md transition active:scale-[0.99]"
                style={{
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }}
              >
                Save to Schedule
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AgendaKindIcon({ kind }: { kind: AgendaItemKind }) {
  switch (kind) {
    case "task":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "job":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
        </svg>
      );
    case "meeting":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="m22 8-6 4 6 4V8Z" />
          <rect x="2" y="6" width="14" height="12" rx="3" />
        </svg>
      );
    case "email":
      return (
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="4" width="20" height="16" rx="3" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
  }
}
