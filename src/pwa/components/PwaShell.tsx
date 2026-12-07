"use client";

import React, { useEffect, useState } from "react";
import { motion } from "motion/react";
import { usePwa } from "../context";
import { PwaTab } from "../types";
import { WorkspaceIcon } from "./WorkspaceIcon";
import { BusinessDrawer } from "./BusinessDrawer";
import { NotificationSheet } from "./NotificationSheet";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const NAV_ITEMS: { id: PwaTab; label: string }[] = [
  { id: "home", label: "Home" },
  { id: "inbox", label: "Inbox" },
  { id: "calendar", label: "Calendar" },
  { id: "contracts", label: "Contracts" },
  { id: "team", label: "Team" },
];

export function PwaShell({ children }: { children: React.ReactNode }) {
  const {
    activeWorkspace,
    activeBusinessId,
    activeTab,
    setActiveTab,
    setLeftDrawerOpen,
    setNotifDrawerOpen,
    unreadNotificationsCount,
    getWorkspaceCounts,
  } = usePwa();

  const currentCounts = getWorkspaceCounts(activeBusinessId);
  const totalGlobalCounts = getWorkspaceCounts("all");
  const otherWorkspacesPending =
    totalGlobalCounts.totalBadge - currentCounts.totalBadge;

  const [installEvent, setInstallEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(true);
  const [installDismissed, setInstallDismissed] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      Boolean((window.navigator as Navigator & { standalone?: boolean }).standalone);
    setIsStandalone(standalone);
    setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent));

    const handler = (e: Event) => {
      e.preventDefault();
      setInstallEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
  }, []);

  const themeVars = {
    "--biz-accent": activeWorkspace.theme.accent,
    "--biz-accent-strong": activeWorkspace.theme.accentStrong,
    "--biz-accent-on-dark": activeWorkspace.theme.accentOnDark,
    "--biz-on-accent": activeWorkspace.theme.onAccent,
    "--biz-on-accent-dark": activeWorkspace.theme.onAccentOnDark,
    "--biz-dark": activeWorkspace.theme.dark,
    "--biz-dark-2": activeWorkspace.theme.darkSecondary,
    "--biz-soft": activeWorkspace.theme.soft,
    "--biz-soft-border": activeWorkspace.theme.softBorder,
    "--biz-badge-text": activeWorkspace.theme.badgeText,
  } as React.CSSProperties;

  return (
    <div
      style={themeVars}
      className="min-h-dvh w-full bg-[#eae8e1] sm:py-5 flex justify-center selection:bg-[var(--biz-accent)] selection:text-[var(--biz-on-accent)]"
    >
      {/* Mobile-first App Frame: Full-bleed on phones, sleek centered mobile container on tablet/desktop */}
      <div className="relative w-full max-w-[460px] min-h-dvh sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[38px] bg-[#f6f5f0] sm:shadow-[0_24px_70px_rgba(20,39,28,0.16)] sm:border sm:border-black/[0.07] overflow-x-hidden flex flex-col">
        {/* Dynamic Top Aura Glow matching uploaded reference mockup */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-64 transition-all duration-500"
          style={{
            background: `radial-gradient(110% 80% at 25% 0%, ${activeWorkspace.theme.auraTop} 0%, ${activeWorkspace.theme.auraSecondary} 48%, rgba(246,245,240,0) 100%)`,
          }}
        />

        {/* Top App Bar */}
        <header
          className="sticky top-0 z-30 px-4 pb-2.5 flex items-center justify-between gap-2 backdrop-blur-md bg-[#f6f5f0]/75"
          style={{
            paddingTop: "max(0.85rem, env(safe-area-inset-top))",
          }}
        >
          {/* Left Business Selector Pill (opens Slack-style Left Panel) */}
          <button
            type="button"
            onClick={() => setLeftDrawerOpen(true)}
            className="group inline-flex items-center gap-2.5 rounded-full bg-white pl-1.5 pr-3.5 py-1.5 shadow-[0_4px_16px_rgba(20,39,28,0.06)] border border-black/[0.05] active:scale-[0.98] transition"
            aria-label="Switch business workspace"
          >
            <WorkspaceIcon workspace={activeWorkspace} size="sm" />
            <div className="text-left min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="font-outfit font-semibold text-[13.5px] text-[var(--ink)] truncate max-w-[138px]">
                  {activeWorkspace.shortName}
                </span>
                {currentCounts.todoCount > 0 && (
                  <span
                    className="px-1.5 py-0.2 rounded-full text-[10.5px] font-bold leading-4"
                    style={{
                      backgroundColor: activeWorkspace.theme.soft,
                      color: activeWorkspace.theme.badgeText,
                    }}
                  >
                    {currentCounts.todoCount}
                  </span>
                )}
              </div>
            </div>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-[var(--slate)]"
            >
              <path d="m6 9 6 6 6-6" />
            </svg>
            {otherWorkspacesPending > 0 && (
              <span
                title={`${otherWorkspacesPending} items in other workspaces`}
                className="w-2 h-2 rounded-full bg-rose-500 -ml-1"
              />
            )}
          </button>

          {/* Right Notification Button + Avatar */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setNotifDrawerOpen(true)}
              aria-label="Open notifications"
              className="relative w-10 h-10 rounded-full bg-white shadow-[0_4px_16px_rgba(20,39,28,0.06)] border border-black/[0.05] flex items-center justify-center text-[var(--ink)] active:scale-95 transition"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              {unreadNotificationsCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs"
                  style={{
                    backgroundColor: activeWorkspace.theme.accent,
                    color: activeWorkspace.theme.onAccent,
                  }}
                >
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setLeftDrawerOpen(true)}
              aria-label="Workspace profile"
              className="w-10 h-10 rounded-full font-outfit font-bold text-xs flex items-center justify-center shadow-[0_4px_16px_rgba(20,39,28,0.08)] border-2 border-white transition-colors"
              style={{
                backgroundColor: activeWorkspace.theme.dark,
                color: activeWorkspace.theme.accentOnDark,
              }}
            >
              PP
            </button>
          </div>
        </header>

        {/* Optional Install PWA Banner on mobile browsers */}
        {!isStandalone && !installDismissed && (installEvent || isIOS) && (
          <div className="mx-4 mt-1 mb-2 rounded-2xl bg-white/90 border border-black/[0.06] px-3.5 py-2.5 flex items-center justify-between gap-2 shadow-xs relative z-10">
            <div className="min-w-0">
              <p className="text-xs font-semibold text-[var(--ink)]">
                Install Prestige Hub App
              </p>
              <p className="text-[11px] text-[var(--slate)] truncate">
                {installEvent
                  ? "Add to Home Screen for instant mobile access."
                  : "Tap Share ⎋ then 'Add to Home Screen' on iOS."}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {installEvent && (
                <button
                  type="button"
                  onClick={async () => {
                    await installEvent.prompt();
                    setInstallEvent(null);
                  }}
                  className="px-3 py-1.5 rounded-full text-[11px] font-semibold"
                  style={{
                    backgroundColor: activeWorkspace.theme.accent,
                    color: activeWorkspace.theme.onAccent,
                  }}
                >
                  Install
                </button>
              )}
              <button
                type="button"
                onClick={() => setInstallDismissed(true)}
                className="w-6 h-6 rounded-full bg-black/[0.05] text-xs text-[var(--slate)] flex items-center justify-center"
                aria-label="Dismiss install hint"
              >
                ×
              </button>
            </div>
          </div>
        )}

        {/* Main Page Content */}
        <main className="relative z-10 flex-1 px-4 pb-28 pt-1">
          {children}
        </main>

        {/* Floating Bottom Pill Navigation Dock (EcoTrack / Modern iOS style) */}
        <nav
          aria-label="Primary app navigation"
          className="fixed sm:sticky bottom-0 inset-x-0 z-30 pointer-events-none flex justify-center px-3"
          style={{
            paddingBottom: "max(0.85rem, env(safe-area-inset-bottom))",
          }}
        >
          <div className="pointer-events-auto w-full max-w-[428px] rounded-full bg-white/95 backdrop-blur-xl p-1.5 shadow-[0_14px_38px_rgba(20,39,28,0.16)] border border-black/[0.07] flex items-center justify-between gap-1">
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              const badge =
                item.id === "inbox"
                  ? currentCounts.unreadInbox
                  : item.id === "team"
                  ? currentCounts.openTickets
                  : item.id === "contracts"
                  ? currentCounts.pendingContracts
                  : 0;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center justify-center gap-1.5 rounded-full py-2.5 transition-all ${
                    active
                      ? "px-4 text-white font-semibold"
                      : "px-3 text-[var(--slate)] hover:text-[var(--ink)]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="pwaBottomDockActive"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full"
                      style={{ backgroundColor: activeWorkspace.theme.dark }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <TabIcon
                      tab={item.id}
                      accentColor={
                        active ? activeWorkspace.theme.accentOnDark : undefined
                      }
                    />
                    {active && (
                      <span className="text-xs font-outfit tracking-tight whitespace-nowrap">
                        {item.label}
                      </span>
                    )}
                  </span>

                  {!active && badge > 0 && (
                    <span
                      className="absolute top-1.5 right-2 w-2 h-2 rounded-full"
                      style={{ backgroundColor: activeWorkspace.theme.accent }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </nav>

        {/* Drawers */}
        <BusinessDrawer />
        <NotificationSheet />
      </div>
    </div>
  );
}

function TabIcon({
  tab,
  accentColor,
}: {
  tab: PwaTab;
  accentColor?: string;
}) {
  const style = accentColor ? { color: accentColor } : undefined;

  switch (tab) {
    case "home":
      return (
        <svg
          style={style}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      );
    case "inbox":
      return (
        <svg
          style={style}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
          <path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
        </svg>
      );
    case "calendar":
      return (
        <svg
          style={style}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="4" width="18" height="18" rx="3" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    case "contracts":
      return (
        <svg
          style={style}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="8" y1="13" x2="16" y2="13" />
          <line x1="8" y1="17" x2="13" y2="17" />
        </svg>
      );
    case "team":
      return (
        <svg
          style={style}
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
  }
}
