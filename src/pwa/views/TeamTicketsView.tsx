"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePwa } from "../context";
import {
  StaffMember,
  TicketCategory,
  TicketItem,
  TicketPriority,
  TicketStatus,
} from "../types";

const STAFF_STATUS_META: Record<
  StaffMember["status"],
  { label: string; cls: string }
> = {
  on_site: { label: "On Site", cls: "bg-emerald-100 text-emerald-800" },
  in_transit: { label: "In Transit", cls: "bg-amber-100 text-amber-800" },
  available: { label: "Available", cls: "bg-sky-100 text-sky-800" },
  off_duty: { label: "Off Duty", cls: "bg-neutral-200 text-neutral-600" },
};

export function TeamTicketsView() {
  const {
    businesses,
    activeBusinessId,
    activeWorkspace,
    staff,
    updateStaffStatus,
    addStaffMember,
    tickets,
    addTicket,
    updateTicketStatus,
    addTicketComment,
    getBusinessById,
  } = usePwa();

  const [section, setSection] = useState<"tickets" | "staff">("tickets");
  const [ticketFilter, setTicketFilter] = useState<"all" | TicketStatus>("all");
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>(null);
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);

  const [newTicketOpen, setNewTicketOpen] = useState(false);
  const [newStaffOpen, setNewStaffOpen] = useState(false);
  const [commentInput, setCommentInput] = useState("");

  // New Ticket form
  const [tTitle, setTTitle] = useState("");
  const [tDesc, setTDesc] = useState("");
  const [tPriority, setTPriority] = useState<TicketPriority>("high");
  const [tCategory, setTCategory] = useState<TicketCategory>("equipment");
  const [tAssignee, setTAssignee] = useState<string>(staff[0]?.id || "st-1");
  const [tBiz, setTBiz] = useState<string>(
    activeBusinessId === "all" ? "pruning" : activeBusinessId
  );

  // New Staff form
  const [sName, setSName] = useState("");
  const [sRole, setSRole] = useState("Climbing Arborist (AQF3)");
  const [sPhone, setSPhone] = useState("04");
  const [sBiz, setSBiz] = useState<string>(
    activeBusinessId === "all" ? "pruning" : activeBusinessId
  );

  const filteredStaff = useMemo(() => {
    return staff.filter(
      (s) =>
        activeBusinessId === "all" || s.businessIds.includes(activeBusinessId)
    );
  }, [staff, activeBusinessId]);

  const workspaceTickets = useMemo(() => {
    return tickets.filter(
      (t) => activeBusinessId === "all" || t.businessId === activeBusinessId
    );
  }, [tickets, activeBusinessId]);

  const filteredTickets = useMemo(() => {
    return workspaceTickets.filter(
      (t) => ticketFilter === "all" || t.status === ticketFilter
    );
  }, [workspaceTickets, ticketFilter]);

  const activeTicket: TicketItem | null = useMemo(
    () => tickets.find((t) => t.id === selectedTicketId) || null,
    [tickets, selectedTicketId]
  );

  const openTicketCount = workspaceTickets.filter(
    (t) => t.status !== "resolved"
  ).length;

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tTitle.trim()) return;
    const biz = activeBusinessId === "all" ? tBiz : activeBusinessId;
    addTicket({
      businessId: biz,
      title: tTitle.trim(),
      description: tDesc.trim() || "Logged via mobile field app.",
      category: tCategory,
      priority: tPriority,
      status: "open",
      assigneeId: tAssignee,
      reporterName: "Prestige Admin",
    });
    setTTitle("");
    setTDesc("");
    setNewTicketOpen(false);
  };

  const handleCreateStaff = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sName.trim()) return;
    const parts = sName.trim().split(/\s+/);
    const initials = (
      (parts[0]?.[0] || "P") + (parts[1]?.[0] || "A")
    ).toUpperCase();
    const biz = activeBusinessId === "all" ? sBiz : activeBusinessId;
    addStaffMember({
      name: sName.trim(),
      initials,
      role: sRole.trim() || "Field Arborist",
      businessIds: [biz],
      status: "available",
      phone: sPhone.trim() || "0439 866 225",
      email: `${parts[0].toLowerCase()}@prestigepruning.com.au`,
      currentLocation: "Eltham Depot",
      vehicleLabel: "Fleet Crew Ute",
      certifications: ["AQF Cert", "First Aid", "White Card"],
      completedJobsWeek: 0,
      avatarBg: activeWorkspace.theme.dark,
    });
    setSName("");
    setNewStaffOpen(false);
  };

  return (
    <div className="space-y-4">
      {/* Top Insight-Style Segmented Switcher (Tickets vs Staff) */}
      <div className="rounded-full bg-white p-1.5 shadow-[0_6px_22px_rgba(20,39,28,0.05)] border border-black/[0.05] grid grid-cols-2 gap-1">
        <button
          type="button"
          onClick={() => setSection("tickets")}
          className={`py-2 px-3 rounded-full text-xs font-outfit font-semibold transition flex items-center justify-center gap-1.5 ${
            section === "tickets" ? "shadow-xs" : "text-[var(--slate)]"
          }`}
          style={
            section === "tickets"
              ? {
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }
              : undefined
          }
        >
          <span>Tickets &amp; Issues</span>
          {openTicketCount > 0 && (
            <span className="px-1.5 py-0.2 rounded-full bg-black/15 text-[10.5px] font-bold">
              {openTicketCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => setSection("staff")}
          className={`py-2 px-3 rounded-full text-xs font-outfit font-semibold transition flex items-center justify-center gap-1.5 ${
            section === "staff" ? "shadow-xs" : "text-[var(--slate)]"
          }`}
          style={
            section === "staff"
              ? {
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }
              : undefined
          }
        >
          <span>Staff &amp; Crews ({filteredStaff.length})</span>
        </button>
      </div>

      {section === "tickets" ? (
        <>
          {/* Ticket Summary & Create Bar */}
          <section
            className="rounded-[26px] p-4 text-white flex items-center justify-between gap-3 shadow-[0_12px_28px_rgba(20,39,28,0.12)]"
            style={{ backgroundColor: activeWorkspace.theme.dark }}
          >
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-white/60 font-semibold">
                Field &amp; Ops Desk
              </p>
              <h2 className="font-outfit text-lg font-semibold mt-0.5">
                {openTicketCount} Open Ticket{openTicketCount !== 1 ? "s" : ""}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setTBiz(
                  activeBusinessId === "all" ? "pruning" : activeBusinessId
                );
                setNewTicketOpen(true);
              }}
              className="px-4 py-2 rounded-full text-xs font-semibold shadow-sm active:scale-95 transition"
              style={{
                backgroundColor: activeWorkspace.theme.accentOnDark,
                color: activeWorkspace.theme.onAccentOnDark,
              }}
            >
              + New Ticket
            </button>
          </section>

          {/* Status Filter */}
          <div className="rounded-full bg-white p-1 border border-black/[0.05] flex items-center gap-1">
            {(
              [
                { id: "all", label: "All" },
                { id: "open", label: "Open" },
                { id: "in_progress", label: "In Progress" },
                { id: "resolved", label: "Resolved" },
              ] as const
            ).map((st) => {
              const active = ticketFilter === st.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => setTicketFilter(st.id)}
                  className={`flex-1 py-1.5 rounded-full text-xs font-semibold transition ${
                    active ? "shadow-xs" : "text-[var(--slate)]"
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
                  {st.label}
                </button>
              );
            })}
          </div>

          {/* Ticket Cards */}
          <section className="space-y-2.5">
            {filteredTickets.map((tck) => {
              const biz = getBusinessById(tck.businessId);
              const assignee = staff.find((s) => s.id === tck.assigneeId);

              return (
                <button
                  key={tck.id}
                  type="button"
                  onClick={() => setSelectedTicketId(tck.id)}
                  className={`w-full text-left rounded-[24px] p-4 border transition ${
                    tck.status === "resolved"
                      ? "bg-white/70 border-black/[0.03] opacity-75"
                      : "bg-white border-black/[0.05] shadow-[0_8px_24px_rgba(20,39,28,0.04)]"
                  }`}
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
                        {tck.code} · {biz.shortName}
                      </span>
                      {tck.priority === "urgent" && tck.status !== "resolved" && (
                        <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[10px] font-bold">
                          Urgent
                        </span>
                      )}
                      {tck.priority === "high" && tck.status !== "resolved" && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
                          High
                        </span>
                      )}
                    </div>

                    <span className="text-[11px] font-semibold capitalize text-[var(--slate)]">
                      {tck.status.replace("_", " ")}
                    </span>
                  </div>

                  <h3 className="font-outfit font-semibold text-[15px] text-[var(--ink)] mt-2 leading-snug">
                    {tck.title}
                  </h3>
                  <p className="text-xs text-[var(--slate)] mt-1 line-clamp-2">
                    {tck.description}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-black/[0.05] flex items-center justify-between text-[11px] text-[var(--slate)]">
                    <span>
                      Assigned:{" "}
                      <strong className="text-[var(--ink)]">
                        {assignee?.name || "Unassigned"}
                      </strong>
                    </span>
                    <span>
                      {tck.createdAt}
                      {tck.comments.length > 0
                        ? ` · 💬 ${tck.comments.length}`
                        : ""}
                    </span>
                  </div>
                </button>
              );
            })}
          </section>
        </>
      ) : (
        <>
          {/* Staff & Crews Header */}
          <section className="rounded-[26px] bg-white p-4 border border-black/[0.04] shadow-[0_8px_24px_rgba(20,39,28,0.04)] flex items-center justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--slate)] font-semibold">
                Arborists &amp; Coordinators
              </p>
              <h2 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                {filteredStaff.filter((s) => s.status === "on_site").length} On
                Site · {filteredStaff.length} Total Crew
              </h2>
            </div>

            <button
              type="button"
              onClick={() => {
                setSBiz(
                  activeBusinessId === "all" ? "pruning" : activeBusinessId
                );
                setNewStaffOpen(true);
              }}
              className="px-3.5 py-2 rounded-full text-xs font-semibold shadow-xs"
              style={{
                backgroundColor: activeWorkspace.theme.accent,
                color: activeWorkspace.theme.onAccent,
              }}
            >
              + Add Staff
            </button>
          </section>

          {/* Staff Cards */}
          <section className="space-y-3">
            {filteredStaff.map((member) => {
              const stMeta = STAFF_STATUS_META[member.status];
              return (
                <div
                  key={member.id}
                  onClick={() => setSelectedStaff(member)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setSelectedStaff(member);
                  }}
                  className="rounded-[26px] bg-white p-4 border border-black/[0.04] shadow-[0_8px_24px_rgba(20,39,28,0.04)] space-y-3 cursor-pointer hover:border-black/10 transition"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-11 h-11 rounded-2xl text-white font-outfit font-bold text-sm flex items-center justify-center shrink-0"
                        style={{ backgroundColor: member.avatarBg }}
                      >
                        {member.initials}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-outfit font-semibold text-[15px] text-[var(--ink)] truncate">
                          {member.name}
                        </h3>
                        <p className="text-xs text-[var(--slate)] truncate">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold shrink-0 ${stMeta.cls}`}
                    >
                      {stMeta.label}
                    </span>
                  </div>

                  <div className="rounded-2xl bg-[#f6f5f0] p-2.5 grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <p className="text-[10px] text-[var(--slate)]">
                        Current Location
                      </p>
                      <p className="font-semibold text-[var(--ink)] truncate mt-0.5">
                        {member.currentLocation}
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] text-[var(--slate)]">
                        Assigned Fleet
                      </p>
                      <p className="font-semibold text-[var(--ink)] truncate mt-0.5">
                        {member.vehicleLabel}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1">
                      {member.certifications.slice(0, 3).map((cert) => (
                        <span
                          key={cert}
                          className="px-2 py-0.5 rounded-md bg-[#f4f3ed] text-[10.5px] font-medium text-[var(--ink)]"
                        >
                          {cert}
                        </span>
                      ))}
                    </div>

                    <a
                      href={`tel:${member.phone.replace(/\s+/g, "")}`}
                      onClick={(e) => e.stopPropagation()}
                      className="px-3 py-1 rounded-full text-xs font-semibold"
                      style={{
                        backgroundColor: activeWorkspace.theme.soft,
                        color: activeWorkspace.theme.badgeText,
                      }}
                    >
                      Call
                    </a>
                  </div>
                </div>
              );
            })}
          </section>
        </>
      )}

      {/* Ticket Detail & Comment Sheet */}
      <AnimatePresence>
        {activeTicket && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close ticket"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedTicketId(null)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] max-h-[86dvh] overflow-y-auto rounded-t-[32px] bg-white p-6 shadow-2xl space-y-4"
              style={{
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[var(--slate)]">
                    {activeTicket.code} · {activeTicket.category.replace("_", " ")}
                  </span>
                  <h3 className="font-outfit text-lg font-semibold text-[var(--ink)] mt-1">
                    {activeTicket.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedTicketId(null)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              <p className="text-xs text-[var(--slate)] leading-relaxed rounded-2xl bg-[#f6f5f0] p-3.5">
                {activeTicket.description}
              </p>

              {/* Status Progression */}
              <div className="grid grid-cols-3 gap-2">
                {(["open", "in_progress", "resolved"] as const).map((st) => {
                  const active = activeTicket.status === st;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => updateTicketStatus(activeTicket.id, st)}
                      className={`py-2 rounded-full text-xs font-semibold capitalize border transition ${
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

              {/* Comments */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[var(--ink)]">
                  Activity &amp; Field Notes ({activeTicket.comments.length})
                </p>
                {activeTicket.comments.map((cm) => (
                  <div
                    key={cm.id}
                    className="rounded-2xl bg-[#f6f5f0] p-3 text-xs"
                  >
                    <div className="flex justify-between text-[10.5px] text-[var(--slate)] mb-1">
                      <span className="font-semibold text-[var(--ink)]">
                        {cm.author}
                      </span>
                      <span>{cm.time}</span>
                    </div>
                    <p className="text-[var(--ink)]">{cm.text}</p>
                  </div>
                ))}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!commentInput.trim()) return;
                    addTicketComment(
                      activeTicket.id,
                      "Prestige Admin",
                      commentInput
                    );
                    setCommentInput("");
                  }}
                  className="flex items-center gap-2 pt-1"
                >
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Add update or note..."
                    className="flex-1 rounded-full bg-[#f6f5f0] px-4 py-2 text-xs text-[var(--ink)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full text-xs font-semibold"
                    style={{
                      backgroundColor: activeWorkspace.theme.accent,
                      color: activeWorkspace.theme.onAccent,
                    }}
                  >
                    Post
                  </button>
                </form>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Staff Status Sheet */}
      <AnimatePresence>
        {selectedStaff && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close staff modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStaff(null)}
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
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="w-12 h-12 rounded-2xl text-white font-outfit font-bold flex items-center justify-center"
                    style={{ backgroundColor: selectedStaff.avatarBg }}
                  >
                    {selectedStaff.initials}
                  </span>
                  <div>
                    <h3 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                      {selectedStaff.name}
                    </h3>
                    <p className="text-xs text-[var(--slate)]">
                      {selectedStaff.role}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedStaff(null)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              <div className="rounded-2xl bg-[#f6f5f0] p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Mobile</span>
                  <span className="font-semibold">{selectedStaff.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Email</span>
                  <span className="font-semibold">{selectedStaff.email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Workspaces</span>
                  <span className="font-semibold">
                    {selectedStaff.businessIds
                      .map((id) => getBusinessById(id).shortName)
                      .join(", ")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Jobs This Week</span>
                  <span className="font-bold">
                    {selectedStaff.completedJobsWeek} completed
                  </span>
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[var(--ink)] mb-2">
                  Update Live Crew Status
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    ["on_site", "in_transit", "available", "off_duty"] as const
                  ).map((st) => {
                    const live =
                      staff.find((s) => s.id === selectedStaff.id)?.status ||
                      selectedStaff.status;
                    const active = live === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => {
                          updateStaffStatus(selectedStaff.id, st);
                          setSelectedStaff({ ...selectedStaff, status: st });
                        }}
                        className={`py-2.5 rounded-full text-xs font-semibold border transition ${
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
                        {STAFF_STATUS_META[st].label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* New Ticket Modal */}
      <AnimatePresence>
        {newTicketOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close new ticket"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNewTicketOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.form
              onSubmit={handleCreateTicket}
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
                  Raise Field / Ops Ticket
                </h3>
                <button
                  type="button"
                  onClick={() => setNewTicketOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              {activeBusinessId === "all" && (
                <select
                  value={tBiz}
                  onChange={(e) => setTBiz(e.target.value)}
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
                value={tTitle}
                onChange={(e) => setTTitle(e.target.value)}
                placeholder="Issue summary (e.g. Saw chain / Council RFI)"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)]"
                required
              />

              <textarea
                rows={3}
                value={tDesc}
                onChange={(e) => setTDesc(e.target.value)}
                placeholder="Details, site address or machinery ID..."
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
              />

              <div className="grid grid-cols-3 gap-2">
                <select
                  value={tPriority}
                  onChange={(e) =>
                    setTPriority(e.target.value as TicketPriority)
                  }
                  className="rounded-2xl bg-[#f6f5f0] px-2.5 py-2.5 text-xs text-[var(--ink)]"
                >
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="normal">Normal</option>
                </select>

                <select
                  value={tCategory}
                  onChange={(e) =>
                    setTCategory(e.target.value as TicketCategory)
                  }
                  className="rounded-2xl bg-[#f6f5f0] px-2.5 py-2.5 text-xs text-[var(--ink)]"
                >
                  <option value="equipment">Equipment</option>
                  <option value="safety_hazard">Hazard</option>
                  <option value="permit_rfi">Permit RFI</option>
                  <option value="client_issue">Client</option>
                </select>

                <select
                  value={tAssignee}
                  onChange={(e) => setTAssignee(e.target.value)}
                  className="rounded-2xl bg-[#f6f5f0] px-2.5 py-2.5 text-xs text-[var(--ink)]"
                >
                  {staff.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name.split(" ")[0]}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-md"
                style={{
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }}
              >
                Create Ticket
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>

      {/* Add Staff Modal */}
      <AnimatePresence>
        {newStaffOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close staff form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setNewStaffOpen(false)}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.form
              onSubmit={handleCreateStaff}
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
                  Add Crew / Staff Member
                </h3>
                <button
                  type="button"
                  onClick={() => setNewStaffOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              {activeBusinessId === "all" && (
                <select
                  value={sBiz}
                  onChange={(e) => setSBiz(e.target.value)}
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
                value={sName}
                onChange={(e) => setSName(e.target.value)}
                placeholder="Full name (e.g. Liam O'Brien)"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)]"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={sRole}
                  onChange={(e) => setSRole(e.target.value)}
                  placeholder="Role / AQF level"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="tel"
                  value={sPhone}
                  onChange={(e) => setSPhone(e.target.value)}
                  placeholder="Mobile phone"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-md"
                style={{
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }}
              >
                Add to Workspace Roster
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
