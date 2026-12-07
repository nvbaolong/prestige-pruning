"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { usePwa } from "../context";
import { InboxChannel } from "../types";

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
    accounts,
    getBusinessById,
  } = usePwa();

  const [channelTab, setChannelTab] = useState<
    "all" | "website" | "email" | "external"
  >("all");
  const [search, setSearch] = useState("");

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

  const connectedCount = accounts.filter((a) => a.connected).length;

  return (
    <div className="space-y-3.5">
      {/* Header & Search */}
      <section className="rounded-[24px] bg-white p-3.5 shadow-[0_6px_22px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-2.5">
        <div className="flex items-center justify-between gap-2 px-0.5">
          <h1 className="font-outfit text-lg font-semibold text-[var(--ink)]">
            Inbox
          </h1>

          <Link
            href="/app/inbox/accounts"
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
          </Link>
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

      {/* Thread List — Navigates to dedicated page /app/inbox/[id] */}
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
              <Link
                key={t.id}
                href={`/app/inbox/${t.id}`}
                className={`block w-full text-left rounded-[22px] p-3.5 transition border ${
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
              </Link>
            );
          })
        )}
      </section>
    </div>
  );
}
