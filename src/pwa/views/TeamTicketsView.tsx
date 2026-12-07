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
  off_duty: { label: "Off Duty", cls: "bg-neutral-100 text-neutral-600" },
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

  const [tTitle, setTTitle] = useState("");
  const [tDesc, setTDesc] = useState("");
  const [tPriority, setTPriority] = useState<TicketPriority>("high");
  const [tCategory, setTCategory] = useState<TicketCategory>("equipment");
  const [tAssignee, setTAssignee] = useState<string>(staff[0]?.id || "st-1");
  const [tBiz, setTBiz] = useState<string>(
    activeBusinessId === "all" ? "pruning" : activeBusinessId
  );

  const [sName, setSName] = useState("");
  const [sRole, setSRole] = useState("Arborist (AQF3)");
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
      description: tDesc.trim(),
      category: tCategory,
      priority: tPriority,
      status: "open",
      assigneeId: tAssignee,
      reporterName: "Admin",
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
      role: sRole.trim() || "Arborist",
      businessIds: [biz],
      status: "available",
      phone: sPhone.trim() || "0439 866 225",
      email: `${parts[0].toLowerCase()}@prestigepruning.com.au`,
      currentLocation: "Eltham Depot",
      vehicleLabel: "Crew Ute",
      certifications: ["AQF Cert", "First Aid"],
      completedJobsWeek: 0,
      avatarBg: activeWorkspace.theme.accent,
    });
    setSName("");
    setNewStaffOpen(false);
  };

  return (
    <div className="space-y-3.5">
      {/* Top Bar: Segmented Switcher + Add Button */}
      <div className="flex items-center gap-2">
        <div className="flex-1 rounded-full bg-white p-1 shadow-[0_4px_18px_rgba(20,39,28,0.04)] border border-black/[0.05] grid grid-cols-2 gap-1">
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
            <span>Tickets</span>
            {openTicketCount > 0 && (
              <span className="px-1.5 py-0.2 rounded-full bg-black/12 text-[10px] font-bold">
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
            <span>Staff ({filteredStaff.length})</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (section === "tickets") {
              setTBiz(
                activeBusinessId === "all" ? "pruning" : activeBusinessId
              );
              setNewTicketOpen(true);
            } else {
              setSBiz(
                activeBusinessId === "all" ? "pruning" : activeBusinessId
              );
              setNewStaffOpen(true);
            }
          }}
          className="w-10 h-10 rounded-full font-bold text-base flex items-center justify-center shadow-xs shrink-0 active:scale-95 transition"
          style={{
            backgroundColor: activeWorkspace.theme.accent,
            color: activeWorkspace.theme.onAccent,
          }}
          aria-label={section === "tickets" ? "New ticket" : "Add staff"}
        >
          +
        </button>
      </div>

      {section === "tickets" ? (
        <>
          {/* Ticket Status Filter */}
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
                    active ? "" : "text-[var(--slate)]"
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

          {/* Minimal Ticket Cards (no description preview clutter) */}
          <section className="space-y-2">
            {filteredTickets.map((tck) => {
              const biz = getBusinessById(tck.businessId);
              const assignee = staff.find((s) => s.id === tck.assigneeId);

              return (
                <button
                  key={tck.id}
                  type="button"
                  onClick={() => setSelectedTicketId(tck.id)}
                  className={`w-full text-left rounded-[22px] p-3.5 border transition ${
                    tck.status === "resolved"
                      ? "bg-white/65 border-black/[0.03] opacity-70"
                      : "bg-white border-black/[0.04] shadow-[0_4px_18px_rgba(20,39,28,0.035)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-bold"
                        style={{
                          backgroundColor: biz.theme.soft,
                          color: biz.theme.badgeText,
                        }}
                      >
                        {tck.code} · {biz.shortName}
                      </span>
                      {tck.priority === "urgent" &&
                        tck.status !== "resolved" && (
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

                  <h3 className="font-outfit font-semibold text-[14.5px] text-[var(--ink)] mt-1.5 leading-snug">
                    {tck.title}
                  </h3>

                  <div className="mt-2 flex items-center justify-between text-[11px] text-[var(--slate)]">
                    <span>{assignee?.name || "Unassigned"}</span>
                    <span>{tck.createdAt}</span>
                  </div>
                </button>
              );
            })}
          </section>
        </>
      ) : (
        <section className="space-y-2.5">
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
                className="rounded-[24px] bg-white p-4 border border-black/[0.04] shadow-[0_6px_20px_rgba(20,39,28,0.035)] flex items-center justify-between gap-3 cursor-pointer hover:border-black/10 transition"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className="w-11 h-11 rounded-2xl font-outfit font-bold text-xs flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: activeWorkspace.theme.soft,
                      color: activeWorkspace.theme.badgeText,
                    }}
                  >
                    {member.initials}
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-outfit font-semibold text-[15px] text-[var(--ink)] truncate">
                        {member.name}
                      </h3>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${stMeta.cls}`}
                      >
                        {stMeta.label}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--slate)] truncate mt-0.5">
                      {member.role} · {member.currentLocation}
                    </p>
                  </div>
                </div>

                <a
                  href={`tel:${member.phone.replace(/\s+/g, "")}`}
                  onClick={(e) => e.stopPropagation()}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold shrink-0"
                  style={{
                    backgroundColor: activeWorkspace.theme.soft,
                    color: activeWorkspace.theme.badgeText,
                  }}
                >
                  Call
                </a>
              </div>
            );
          })}
        </section>
      )}

      {/* Ticket Detail Sheet (Light Mode) */}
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
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] max-h-[85dvh] overflow-y-auto rounded-t-[32px] bg-white p-6 shadow-2xl space-y-4"
              style={{
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold text-[var(--slate)]">
                    {activeTicket.code}
                  </span>
                  <h3 className="font-outfit text-lg font-semibold text-[var(--ink)] mt-0.5">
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

              {activeTicket.description && (
                <p className="text-xs text-[var(--slate)] leading-relaxed rounded-2xl bg-[#f7f6f1] p-3.5">
                  {activeTicket.description}
                </p>
              )}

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

              <div className="space-y-2">
                {activeTicket.comments.map((cm) => (
                  <div
                    key={cm.id}
                    className="rounded-2xl bg-[#f7f6f1] p-3 text-xs"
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
                    addTicketComment(activeTicket.id, "Admin", commentInput);
                    setCommentInput("");
                  }}
                  className="flex items-center gap-2 pt-1"
                >
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Add note..."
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

      {/* Staff Detail Sheet (Light Mode) */}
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
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="w-11 h-11 rounded-2xl font-outfit font-bold text-sm flex items-center justify-center"
                    style={{
                      backgroundColor: activeWorkspace.theme.soft,
                      color: activeWorkspace.theme.badgeText,
                    }}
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

              <div className="rounded-2xl bg-[#f7f6f1] p-3.5 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Phone</span>
                  <span className="font-semibold">{selectedStaff.phone}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Location</span>
                  <span className="font-semibold">
                    {selectedStaff.currentLocation}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--slate)]">Vehicle</span>
                  <span className="font-semibold">
                    {selectedStaff.vehicleLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selectedStaff.certifications.map((cert) => (
                  <span
                    key={cert}
                    className="px-2.5 py-1 rounded-full bg-[#f4f3ed] text-xs font-medium text-[var(--ink)]"
                  >
                    {cert}
                  </span>
                ))}
              </div>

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
                      {STAFF_STATUS_META[st].label}
                    </button>
                  );
                })}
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
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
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
                  New Ticket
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
                placeholder="Ticket title"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)]"
                required
              />

              <textarea
                rows={2}
                value={tDesc}
                onChange={(e) => setTDesc(e.target.value)}
                placeholder="Notes (optional)"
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
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-xs"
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
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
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
                  Add Staff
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
                placeholder="Full name"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)]"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={sRole}
                  onChange={(e) => setSRole(e.target.value)}
                  placeholder="Role"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="tel"
                  value={sPhone}
                  onChange={(e) => setSPhone(e.target.value)}
                  placeholder="Phone"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-xs"
                style={{
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }}
              >
                Add Staff
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
