"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePwa } from "../../context";
import { InboxChannel } from "../../types";
import { DetailPageShell } from "../../components/DetailPageShell";

function channelLabel(ch: InboxChannel): string {
  switch (ch) {
    case "website_chat":
      return "Web Chat";
    case "website_quote":
      return "Quote Form";
    case "email":
      return "Email";
    case "google_business":
      return "Google";
    case "sms":
      return "SMS";
  }
}

export function InboxDetailClient({ id }: { id: string }) {
  const {
    inbox,
    markThreadRead,
    replyToThread,
    convertThreadToJob,
    convertThreadToTicket,
    getBusinessById,
  } = usePwa();

  const [replyText, setReplyText] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const thread = inbox.find((t) => t.id === id);

  useEffect(() => {
    if (thread?.unread) {
      markThreadRead(thread.id);
    }
  }, [thread?.id, thread?.unread, markThreadRead]);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  if (!thread) {
    return (
      <DetailPageShell title="Message" backTab="inbox">
        <div className="rounded-[24px] bg-white p-6 text-center border border-black/[0.04]">
          <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
            Message not found
          </p>
        </div>
      </DetailPageShell>
    );
  }

  const biz = getBusinessById(thread.businessId);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    replyToThread(thread.id, replyText);
    setReplyText("");
    triggerToast("Reply sent");
  };

  return (
    <DetailPageShell
      title={thread.senderName}
      backTab="inbox"
      businessId={thread.businessId}
      footerSlot={
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <input
            type="text"
            value={replyText}
            onChange={(e) => setReplyText(e.target.value)}
            placeholder="Write a reply..."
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
            Send
          </button>
        </form>
      }
    >
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 inset-x-0 z-50 mx-auto w-fit rounded-full px-4 py-2 text-xs font-semibold shadow-md border border-black/[0.06] bg-white text-[var(--ink)]"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Summary Header Card */}
      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_22px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span
            className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
            style={{
              backgroundColor: biz.theme.soft,
              color: biz.theme.badgeText,
            }}
          >
            {biz.shortName} · {channelLabel(thread.channel)} · {thread.suburb}
          </span>
          {thread.estimatedValue && (
            <span className="font-outfit font-bold text-sm text-[var(--ink)]">
              {thread.estimatedValue}
            </span>
          )}
        </div>

        <div>
          <h2 className="font-outfit font-semibold text-base text-[var(--ink)] leading-snug">
            {thread.subject}
          </h2>
          <p className="text-xs text-[var(--slate)] mt-1">
            {thread.senderContact}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              convertThreadToJob(thread);
              triggerToast("Added to Calendar");
            }}
            className="py-2 px-3 rounded-full text-xs font-semibold bg-[#f4f3ed] hover:bg-black/[0.06] text-[var(--ink)] transition"
          >
            + Add to Calendar
          </button>
          <button
            type="button"
            onClick={() => {
              convertThreadToTicket(thread);
              triggerToast("Ticket created");
            }}
            className="py-2 px-3 rounded-full text-xs font-semibold bg-[#f4f3ed] hover:bg-black/[0.06] text-[var(--ink)] transition"
          >
            + Create Ticket
          </button>
        </div>
      </section>

      {/* Message Stream */}
      <section className="space-y-2.5">
        {thread.messages.map((m) => {
          const isTeam = m.sender === "team";
          return (
            <div
              key={m.id}
              className={`rounded-[22px] p-4 max-w-[92%] border ${
                isTeam
                  ? "ml-auto"
                  : "bg-white border-black/[0.05] text-[var(--ink)]"
              }`}
              style={
                isTeam
                  ? {
                      backgroundColor: biz.theme.soft,
                      borderColor: biz.theme.softBorder,
                      color: "var(--ink)",
                    }
                  : undefined
              }
            >
              <div className="flex items-center justify-between gap-3 text-[11px] text-[var(--slate)] mb-1.5">
                <span className="font-semibold text-[var(--ink)]">
                  {m.authorName}
                </span>
                <span>{m.timestamp}</span>
              </div>
              <p className="text-xs leading-relaxed">{m.body}</p>
            </div>
          );
        })}

        {thread.attachments && thread.attachments.length > 0 && (
          <div className="rounded-[22px] bg-white p-3.5 border border-black/[0.04] flex flex-wrap gap-1.5">
            {thread.attachments.map((file) => (
              <span
                key={file}
                className="px-3 py-1 rounded-xl bg-[#f6f5f0] text-xs font-medium text-[var(--ink)]"
              >
                📎 {file}
              </span>
            ))}
          </div>
        )}
      </section>
    </DetailPageShell>
  );
}
