"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePwa } from "../context";
import { InboxChannel, InboxThread } from "../types";

const CHANNEL_FILTERS: {
  id: "all" | "website" | "email" | "external";
  label: string;
}[] = [
  { id: "all", label: "All" },
  { id: "website", label: "Website" },
  { id: "email", label: "Email" },
  { id: "external", label: "Google / SMS" },
];

function channelBadgeLabel(ch: InboxChannel): string {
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

export function InboxView() {
  const {
    activeBusinessId,
    activeWorkspace,
    inbox,
    markThreadRead,
    replyToThread,
    convertThreadToJob,
    convertThreadToTicket,
    accounts,
    toggleAccountConnection,
    getBusinessById,
  } = usePwa();

  const [channelTab, setChannelTab] = useState<
    "all" | "website" | "email" | "external"
  >("all");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [accountsSheetOpen, setAccountsSheetOpen] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2400);
  };

  const filteredThreads = useMemo(() => {
    return inbox.filter((t) => {
      if (activeBusinessId !== "all" && t.businessId !== activeBusinessId) {
        return false;
      }
      if (channelTab === "website") {
        if (t.channel !== "website_chat" && t.channel !== "website_quote")
          return false;
      } else if (channelTab === "email") {
        if (t.channel !== "email") return false;
      } else if (channelTab === "external") {
        if (t.channel !== "google_business" && t.channel !== "sms")
          return false;
      }
      if (search.trim()) {
        const q = search.toLowerCase();
        return (
          t.senderName.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.suburb.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [inbox, activeBusinessId, channelTab, search]);

  const activeThread: InboxThread | null = useMemo(
    () => inbox.find((t) => t.id === selectedId) || null,
    [inbox, selectedId]
  );

  const openThread = (thread: InboxThread) => {
    markThreadRead(thread.id);
    setSelectedId(thread.id);
  };

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThread || !replyText.trim()) return;
    replyToThread(activeThread.id, replyText);
    setReplyText("");
    triggerToast("Reply sent");
  };

  const connectedCount = accounts.filter((a) => a.connected).length;

  return (
    <div className="space-y-3.5">
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-16 inset-x-0 z-50 mx-auto w-fit max-w-[90vw] rounded-full px-4 py-2 text-xs font-semibold shadow-md border border-black/[0.06] bg-white text-[var(--ink)]"
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Clean Header & Search */}
      <section className="rounded-[24px] bg-white p-3.5 shadow-[0_6px_22px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h1 className="font-outfit text-lg font-semibold text-[var(--ink)]">
            Inbox
          </h1>

          <button
            type="button"
            onClick={() => setAccountsSheetOpen(true)}
            className="h-8 px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
            style={{
              backgroundColor: activeWorkspace.theme.soft,
              color: activeWorkspace.theme.badgeText,
            }}
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: activeWorkspace.theme.accent }}
            />
            <span>{connectedCount} Accounts</span>
          </button>
        </div>

        <div className="relative">
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--slate)]"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search messages..."
            className="w-full rounded-2xl bg-[#f6f5f0] pl-9 pr-3.5 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--slate)]/70 focus:outline-none"
          />
        </div>
      </section>

      {/* Channel Filter Pills */}
      <div className="rounded-full bg-white p-1 border border-black/[0.05] flex items-center gap-1">
        {CHANNEL_FILTERS.map((ch) => {
          const active = channelTab === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChannelTab(ch.id)}
              className={`flex-1 py-1.5 px-2.5 rounded-full text-xs font-semibold transition whitespace-nowrap ${
                active ? "shadow-xs" : "text-[var(--slate)]"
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
              {ch.label}
            </button>
          );
        })}
      </div>

      {/* Clean Minimal Thread List */}
      <section className="space-y-2">
        {filteredThreads.length === 0 ? (
          <div className="rounded-[22px] bg-white p-6 text-center border border-black/[0.04]">
            <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
              No messages
            </p>
          </div>
        ) : (
          filteredThreads.map((t) => {
            const biz = getBusinessById(t.businessId);
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => openThread(t)}
                className={`w-full text-left rounded-[22px] p-3.5 transition border ${
                  t.unread
                    ? "bg-white border-black/[0.07] shadow-[0_4px_18px_rgba(20,39,28,0.04)]"
                    : "bg-white/70 border-black/[0.03]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    {t.unread && (
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: biz.theme.accent }}
                      />
                    )}
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-bold truncate"
                      style={{
                        backgroundColor: biz.theme.soft,
                        color: biz.theme.badgeText,
                      }}
                    >
                      {activeBusinessId === "all"
                        ? `${biz.shortName} · ${channelBadgeLabel(t.channel)}`
                        : channelBadgeLabel(t.channel)}
                    </span>
                    <span className="text-[11px] text-[var(--slate)] truncate">
                      {t.suburb}
                    </span>
                  </div>
                  <span className="text-[11px] text-[var(--slate)] shrink-0">
                    {t.timestamp}
                  </span>
                </div>

                <div className="mt-1.5 flex items-baseline justify-between gap-2">
                  <p
                    className={`font-outfit text-[14.5px] truncate ${
                      t.unread
                        ? "font-bold text-[var(--ink)]"
                        : "font-semibold text-[var(--ink)]/85"
                    }`}
                  >
                    {t.senderName}
                  </p>
                  {t.estimatedValue && (
                    <span className="shrink-0 text-xs font-outfit font-bold text-[var(--ink)]">
                      {t.estimatedValue}
                    </span>
                  )}
                </div>

                <p className="text-xs text-[var(--slate)] mt-0.5 truncate">
                  {t.subject}
                </p>
              </button>
            );
          })
        )}
      </section>

      {/* Thread Conversation Sheet (Light Mode) */}
      <AnimatePresence>
        {activeThread && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close thread"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedId(null)}
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] max-h-[86dvh] flex flex-col rounded-t-[32px] bg-[#f8f7f3] shadow-2xl"
              style={{
                paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="p-5 pb-3.5 bg-white rounded-t-[32px] border-b border-black/[0.06]">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold"
                      style={{
                        backgroundColor: getBusinessById(
                          activeThread.businessId
                        ).theme.soft,
                        color: getBusinessById(activeThread.businessId).theme
                          .badgeText,
                      }}
                    >
                      {channelBadgeLabel(activeThread.channel)} ·{" "}
                      {activeThread.suburb}
                    </span>
                    <h3 className="font-outfit font-semibold text-base text-[var(--ink)] mt-1 leading-snug">
                      {activeThread.subject}
                    </h3>
                    <p className="text-xs text-[var(--slate)] mt-0.5">
                      {activeThread.senderName} · {activeThread.senderContact}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="w-8 h-8 rounded-full bg-[#f6f5f0] flex items-center justify-center shrink-0"
                  >
                    ×
                  </button>
                </div>

                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      convertThreadToJob(activeThread);
                      triggerToast("Added to Calendar");
                    }}
                    className="flex-1 py-2 px-3 rounded-full text-xs font-semibold bg-[#f4f3ed] hover:bg-black/[0.06] text-[var(--ink)] transition"
                  >
                    + Add to Calendar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      convertThreadToTicket(activeThread);
                      triggerToast("Ticket created");
                    }}
                    className="flex-1 py-2 px-3 rounded-full text-xs font-semibold bg-[#f4f3ed] hover:bg-black/[0.06] text-[var(--ink)] transition"
                  >
                    + Create Ticket
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-2.5">
                {activeThread.messages.map((m) => {
                  const isTeam = m.sender === "team";
                  return (
                    <div
                      key={m.id}
                      className={`rounded-2xl p-3.5 max-w-[90%] border ${
                        isTeam
                          ? "ml-auto"
                          : "bg-white border-black/[0.05] text-[var(--ink)]"
                      }`}
                      style={
                        isTeam
                          ? {
                              backgroundColor: activeWorkspace.theme.soft,
                              borderColor: activeWorkspace.theme.softBorder,
                              color: "var(--ink)",
                            }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-3 text-[10.5px] text-[var(--slate)] mb-1">
                        <span className="font-semibold text-[var(--ink)]">
                          {m.authorName}
                        </span>
                        <span>{m.timestamp}</span>
                      </div>
                      <p className="text-xs leading-relaxed">{m.body}</p>
                    </div>
                  );
                })}

                {activeThread.attachments &&
                  activeThread.attachments.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeThread.attachments.map((file) => (
                        <span
                          key={file}
                          className="px-2.5 py-1 rounded-xl bg-white border border-black/[0.05] text-[11px] font-medium text-[var(--ink)]"
                        >
                          📎 {file}
                        </span>
                      ))}
                    </div>
                  )}
              </div>

              <form
                onSubmit={handleSendReply}
                className="px-4 pt-2 flex items-center gap-2"
              >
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
                    backgroundColor: activeWorkspace.theme.accent,
                    color: activeWorkspace.theme.onAccent,
                  }}
                >
                  Send
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Connected Accounts Sheet (Light Mode) */}
      <AnimatePresence>
        {accountsSheetOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close accounts sheet"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setAccountsSheetOpen(false)}
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
            />
            <motion.div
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
                  Connected Accounts
                </h3>
                <button
                  type="button"
                  onClick={() => setAccountsSheetOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              <div className="space-y-2">
                {accounts.map((acc) => (
                  <div
                    key={acc.id}
                    className="rounded-2xl bg-[#f6f5f0] p-3 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-outfit font-semibold text-xs text-[var(--ink)] truncate">
                        {acc.label}
                      </p>
                      <p className="text-[11px] text-[var(--slate)] truncate">
                        {acc.handle}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleAccountConnection(acc.id)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 transition ${
                        acc.connected
                          ? ""
                          : "bg-white border border-black/10 text-[var(--slate)]"
                      }`}
                      style={
                        acc.connected
                          ? {
                              backgroundColor: activeWorkspace.theme.accent,
                              color: activeWorkspace.theme.onAccent,
                            }
                          : undefined
                      }
                    >
                      {acc.connected ? "Connected" : "Connect"}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
