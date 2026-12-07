"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePwa } from "../context";
import { InboxChannel, InboxThread } from "../types";

const CHANNEL_FILTERS: { id: "all" | "website" | "email" | "external"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "website", label: "Web & Chat" },
  { id: "email", label: "Email" },
  { id: "external", label: "Google / SMS" },
];

function channelBadgeLabel(ch: InboxChannel): string {
  switch (ch) {
    case "website_chat":
      return "Ask an Arborist Chat";
    case "website_quote":
      return "Website Quote Form";
    case "email":
      return "Synced Email";
    case "google_business":
      return "Google Business";
    case "sms":
      return "Direct SMS";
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
    syncAllExternalSources,
    isSyncing,
    lastGlobalSyncLabel,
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
    setTimeout(() => setToastMsg(null), 2600);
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
    triggerToast("Reply sent via connected account");
  };

  const connectedCount = accounts.filter((a) => a.connected).length;

  return (
    <div className="space-y-4">
      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-16 inset-x-0 z-50 mx-auto w-fit max-w-[90vw] rounded-full px-4 py-2 text-xs font-semibold shadow-lg"
            style={{
              backgroundColor: activeWorkspace.theme.dark,
              color: "#ffffff",
            }}
          >
            {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header & Connected Accounts Card */}
      <section className="rounded-[26px] bg-white p-4 shadow-[0_8px_28px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] uppercase tracking-[0.12em] text-[var(--slate)] font-semibold">
              Unified Multi-Channel
            </p>
            <h1 className="font-outfit text-xl font-semibold text-[var(--ink)]">
              {activeWorkspace.shortName} Inbox
            </h1>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={syncAllExternalSources}
              className="h-9 px-3 rounded-full bg-[#f6f5f0] hover:bg-black/[0.06] text-xs font-semibold text-[var(--ink)] inline-flex items-center gap-1.5 transition"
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
              <span>{isSyncing ? "Syncing..." : "Sync"}</span>
            </button>

            <button
              type="button"
              onClick={() => setAccountsSheetOpen(true)}
              className="h-9 px-3 rounded-full text-xs font-semibold inline-flex items-center gap-1.5"
              style={{
                backgroundColor: activeWorkspace.theme.soft,
                color: activeWorkspace.theme.badgeText,
              }}
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: activeWorkspace.theme.accent }}
              />
              <span>{connectedCount} Sources</span>
            </button>
          </div>
        </div>

        {/* Search Input */}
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
            placeholder="Search website leads, emails, suburbs..."
            className="w-full rounded-2xl bg-[#f6f5f0] pl-9 pr-3.5 py-2.5 text-xs text-[var(--ink)] placeholder:text-[var(--slate)]/70 focus:outline-none"
          />
        </div>

        <p className="text-[11px] text-[var(--slate)]">
          {lastGlobalSyncLabel} · Website Chat, Quote Forms, Gmail &amp; Google Business
        </p>
      </section>

      {/* Channel Filter Pills */}
      <div className="rounded-full bg-white p-1 border border-black/[0.05] shadow-xs flex items-center gap-1">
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

      {/* Thread List */}
      <section className="space-y-2.5">
        {filteredThreads.length === 0 ? (
          <div className="rounded-[24px] bg-white p-8 text-center border border-black/[0.04]">
            <p className="font-outfit font-semibold text-[var(--ink)]">
              Inbox clear
            </p>
            <p className="text-xs text-[var(--slate)] mt-1">
              No messages match this channel or workspace filter.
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
                className={`w-full text-left rounded-[24px] p-4 transition border ${
                  t.unread
                    ? "bg-white border-black/[0.08] shadow-[0_8px_24px_rgba(20,39,28,0.05)]"
                    : "bg-white/80 border-black/[0.04]"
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
                      className="px-2.5 py-0.5 rounded-full text-[10px] font-bold truncate"
                      style={{
                        backgroundColor: biz.theme.soft,
                        color: biz.theme.badgeText,
                      }}
                    >
                      {activeBusinessId === "all"
                        ? `${biz.shortName} · ${channelBadgeLabel(t.channel)}`
                        : channelBadgeLabel(t.channel)}
                    </span>
                  </div>
                  <span className="text-[11px] text-[var(--slate)] shrink-0">
                    {t.timestamp}
                  </span>
                </div>

                <div className="mt-2 flex items-baseline justify-between gap-2">
                  <p
                    className={`font-outfit text-[15px] truncate ${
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

                <p className="text-xs font-semibold text-[var(--ink)]/90 mt-0.5 truncate">
                  {t.subject}
                </p>
                <p className="text-xs text-[var(--slate)] mt-1 line-clamp-2 leading-relaxed">
                  {t.preview}
                </p>

                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--slate)]">
                  <span>📍 {t.suburb}</span>
                  {t.attachments && t.attachments.length > 0 && (
                    <span className="px-2 py-0.5 rounded-md bg-[#f4f3ed] font-medium">
                      📎 {t.attachments.length} file
                      {t.attachments.length > 1 ? "s" : ""}
                    </span>
                  )}
                </div>
              </button>
            );
          })
        )}
      </section>

      {/* Thread Conversation Sheet */}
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
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />

            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] max-h-[88dvh] flex flex-col rounded-t-[32px] bg-[#f6f5f0] shadow-2xl"
              style={{
                paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
              }}
            >
              {/* Header */}
              <div className="p-5 pb-3.5 bg-white rounded-t-[32px] border-b border-black/[0.06]">
                <div className="w-10 h-1 rounded-full bg-black/15 mx-auto -mt-1 mb-3" />
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span
                      className="inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold"
                      style={{
                        backgroundColor: getBusinessById(activeThread.businessId)
                          .theme.soft,
                        color: getBusinessById(activeThread.businessId).theme
                          .badgeText,
                      }}
                    >
                      {activeThread.accountLabel}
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

                {/* 1-Tap Actions: Convert to Job or Ticket */}
                <div className="mt-3 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      convertThreadToJob(activeThread);
                      triggerToast("Added to Calendar & Today's Jobs");
                    }}
                    className="flex-1 py-2 px-3 rounded-full text-xs font-semibold bg-[#f4f3ed] hover:bg-black/[0.07] text-[var(--ink)] transition"
                  >
                    + Convert to Job
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      convertThreadToTicket(activeThread);
                      triggerToast("Created field ticket in Team & Tickets");
                    }}
                    className="flex-1 py-2 px-3 rounded-full text-xs font-semibold bg-[#f4f3ed] hover:bg-black/[0.07] text-[var(--ink)] transition"
                  >
                    + Create Ticket
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {activeThread.messages.map((m) => {
                  const isTeam = m.sender === "team";
                  return (
                    <div
                      key={m.id}
                      className={`rounded-2xl p-3.5 max-w-[90%] ${
                        isTeam
                          ? "ml-auto text-white"
                          : "bg-white border border-black/[0.05] text-[var(--ink)]"
                      }`}
                      style={
                        isTeam
                          ? { backgroundColor: activeWorkspace.theme.dark }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between gap-3 text-[10.5px] opacity-70 mb-1">
                        <span className="font-semibold">{m.authorName}</span>
                        <span>{m.timestamp}</span>
                      </div>
                      <p className="text-xs leading-relaxed">{m.body}</p>
                    </div>
                  );
                })}

                {activeThread.attachments && activeThread.attachments.length > 0 && (
                  <div className="rounded-2xl bg-white p-3 border border-black/[0.05]">
                    <p className="text-[11px] font-semibold text-[var(--slate)] mb-1.5">
                      Attachments
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {activeThread.attachments.map((file) => (
                        <span
                          key={file}
                          className="px-2.5 py-1 rounded-xl bg-[#f6f5f0] text-[11px] font-medium text-[var(--ink)]"
                        >
                          📎 {file}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Reply Composer */}
              <form
                onSubmit={handleSendReply}
                className="px-4 pt-2 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Reply as ${
                    getBusinessById(activeThread.businessId).name
                  }...`}
                  className="flex-1 rounded-full bg-white border border-black/10 px-4 py-2.5 text-xs text-[var(--ink)] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-full text-xs font-semibold shadow-sm shrink-0"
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

      {/* Connected User Accounts Sheet */}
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
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            />
            <motion.div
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
                <div>
                  <h3 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                    Connected Accounts &amp; Feeds
                  </h3>
                  <p className="text-xs text-[var(--slate)]">
                    Pulls website chats, quote forms, emails &amp; messages
                  </p>
                </div>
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
                    className="rounded-2xl bg-[#f6f5f0] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="font-outfit font-semibold text-xs text-[var(--ink)] truncate">
                        {acc.label}
                      </p>
                      <p className="text-[11px] text-[var(--slate)] truncate">
                        {acc.handle} · {acc.lastSynced}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleAccountConnection(acc.id)}
                      className={`px-3 py-1.5 rounded-full text-[11px] font-semibold shrink-0 transition ${
                        acc.connected
                          ? "text-white"
                          : "bg-white border border-black/10 text-[var(--slate)]"
                      }`}
                      style={
                        acc.connected
                          ? {
                              backgroundColor: activeWorkspace.theme.dark,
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
