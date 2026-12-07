"use client";

import React, { useState } from "react";
import { usePwa } from "../../context";
import { DetailPageShell } from "../../components/DetailPageShell";

export function TicketDetailClient({ id }: { id: string }) {
  const {
    tickets,
    staff,
    updateTicketStatus,
    addTicketComment,
    getBusinessById,
  } = usePwa();

  const [commentInput, setCommentInput] = useState("");
  const ticket = tickets.find((t) => t.id === id);

  if (!ticket) {
    return (
      <DetailPageShell title="Ticket" backTab="team">
        <div className="rounded-[24px] bg-white p-6 text-center border border-black/[0.04]">
          <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
            Ticket not found
          </p>
        </div>
      </DetailPageShell>
    );
  }

  const biz = getBusinessById(ticket.businessId);
  const assignee = staff.find((s) => s.id === ticket.assigneeId);

  return (
    <DetailPageShell
      title={ticket.code}
      backTab="team"
      businessId={ticket.businessId}
      footerSlot={
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!commentInput.trim()) return;
            addTicketComment(ticket.id, "Admin", commentInput);
            setCommentInput("");
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={commentInput}
            onChange={(e) => setCommentInput(e.target.value)}
            placeholder="Add note..."
            className="flex-1 rounded-full bg-white border border-black/10 px-4 py-2.5 text-xs text-[var(--ink)] focus:outline-none"
          />
          <button
            type="submit"
            className="px-4 py-2.5 rounded-full text-xs font-semibold shadow-xs shrink-0"
            style={{
              backgroundColor: biz.theme.accent,
              color: biz.theme.onAccent,
            }}
          >
            Post
          </button>
        </form>
      }
    >
      <section className="rounded-[26px] bg-white p-5 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-3.5">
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
            {ticket.priority === "urgent" && ticket.status !== "resolved" && (
              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-bold">
                Urgent
              </span>
            )}
            {ticket.priority === "high" && ticket.status !== "resolved" && (
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
                High
              </span>
            )}
          </div>
          <span className="text-xs text-[var(--slate)]">
            {ticket.createdAt}
          </span>
        </div>

        <h2 className="font-outfit text-xl font-semibold text-[var(--ink)] leading-snug">
          {ticket.title}
        </h2>

        {ticket.description && (
          <p className="text-xs text-[var(--slate)] leading-relaxed rounded-2xl bg-[#f7f6f1] p-3.5">
            {ticket.description}
          </p>
        )}

        <div className="rounded-2xl bg-[#f7f6f1] p-3.5 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Assignee</span>
            <span className="font-semibold">
              {assignee?.name || "Unassigned"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Category</span>
            <span className="font-semibold capitalize">
              {ticket.category.replace("_", " ")}
            </span>
          </div>
          {ticket.suburb && (
            <div className="flex justify-between">
              <span className="text-[var(--slate)]">Location</span>
              <span className="font-semibold">{ticket.suburb}</span>
            </div>
          )}
        </div>
      </section>

      {/* Status Selector */}
      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04]">
        <div className="grid grid-cols-3 gap-2">
          {(["open", "in_progress", "resolved"] as const).map((st) => {
            const active = ticket.status === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => updateTicketStatus(ticket.id, st)}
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

      {/* Comments */}
      {ticket.comments.length > 0 && (
        <section className="space-y-2">
          {ticket.comments.map((cm) => (
            <div
              key={cm.id}
              className="rounded-[22px] bg-white p-3.5 border border-black/[0.04] text-xs"
            >
              <div className="flex justify-between text-[11px] text-[var(--slate)] mb-1">
                <span className="font-semibold text-[var(--ink)]">
                  {cm.author}
                </span>
                <span>{cm.time}</span>
              </div>
              <p className="text-[var(--ink)] leading-relaxed">{cm.text}</p>
            </div>
          ))}
        </section>
      )}
    </DetailPageShell>
  );
}
