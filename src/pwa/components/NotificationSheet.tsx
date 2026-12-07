"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { usePwa } from "../context";
import { AppNotification } from "../types";

export function NotificationSheet() {
  const router = useRouter();
  const {
    notifDrawerOpen,
    setNotifDrawerOpen,
    notifications,
    activeBusinessId,
    activeWorkspace,
    markNotificationRead,
    markAllNotificationsRead,
    setActiveTab,
    getBusinessById,
  } = usePwa();

  const [onlyUnread, setOnlyUnread] = useState(false);

  const visible = notifications.filter((n) => {
    const bizOk =
      activeBusinessId === "all" || n.businessId === activeBusinessId;
    const readOk = !onlyUnread || n.unread;
    return bizOk && readOk;
  });

  const handleOpenNotif = (n: AppNotification) => {
    markNotificationRead(n.id);
    setActiveTab(n.targetTab);
    setNotifDrawerOpen(false);
    if (n.detailHref) {
      router.push(n.detailHref);
    }
  };

  return (
    <AnimatePresence>
      {notifDrawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.button
            type="button"
            aria-label="Close notifications"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setNotifDrawerOpen(false)}
            className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative z-10 flex h-full w-[88vw] max-w-[360px] flex-col bg-[#f8f7f3] text-[var(--ink)] shadow-2xl border-l border-black/[0.06]"
            style={{
              paddingTop: "max(1.1rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.1rem, env(safe-area-inset-bottom))",
            }}
          >
            <div className="px-5 pb-3.5 border-b border-black/[0.06] flex items-center justify-between">
              <h2 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                Notifications
              </h2>
              <button
                type="button"
                onClick={() => setNotifDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-white border border-black/[0.06] flex items-center justify-center text-[var(--slate)]"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                >
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="px-5 py-3 flex items-center justify-between gap-2">
              <div className="inline-flex rounded-full bg-white p-1 border border-black/[0.05]">
                <button
                  type="button"
                  onClick={() => setOnlyUnread(false)}
                  className="px-3.5 py-1 rounded-full text-xs font-semibold transition"
                  style={
                    !onlyUnread
                      ? {
                          backgroundColor: activeWorkspace.theme.accent,
                          color: activeWorkspace.theme.onAccent,
                        }
                      : { color: "var(--slate)" }
                  }
                >
                  All
                </button>
                <button
                  type="button"
                  onClick={() => setOnlyUnread(true)}
                  className="px-3.5 py-1 rounded-full text-xs font-semibold transition"
                  style={
                    onlyUnread
                      ? {
                          backgroundColor: activeWorkspace.theme.accent,
                          color: activeWorkspace.theme.onAccent,
                        }
                      : { color: "var(--slate)" }
                  }
                >
                  Unread
                </button>
              </div>

              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="text-xs font-semibold text-[var(--slate)] hover:text-[var(--ink)]"
              >
                Mark all read
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
              {visible.length === 0 ? (
                <div className="rounded-[22px] bg-white p-6 text-center border border-black/[0.04]">
                  <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
                    No notifications
                  </p>
                </div>
              ) : (
                visible.map((n) => {
                  const biz = getBusinessById(n.businessId);
                  return (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => handleOpenNotif(n)}
                      className={`w-full text-left rounded-[20px] p-3.5 transition border ${
                        n.unread
                          ? "bg-white border-black/[0.07] shadow-xs"
                          : "bg-white/60 border-black/[0.03]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
                          style={{
                            backgroundColor: biz.theme.soft,
                            color: biz.theme.badgeText,
                          }}
                        >
                          {biz.shortName}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[11px] text-[var(--slate)]">
                            {n.timeLabel}
                          </span>
                          {n.unread && (
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{ backgroundColor: biz.theme.accent }}
                            />
                          )}
                        </div>
                      </div>
                      <p className="font-outfit font-semibold text-[13.5px] text-[var(--ink)] leading-snug">
                        {n.title}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
