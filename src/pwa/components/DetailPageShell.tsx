"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { usePwa } from "../context";
import { PwaTab } from "../types";
import { WorkspaceIcon } from "./WorkspaceIcon";

export function DetailPageShell({
  title,
  backTab,
  businessId,
  rightSlot,
  footerSlot,
  children,
}: {
  title: string;
  backTab: PwaTab;
  businessId?: string;
  rightSlot?: React.ReactNode;
  footerSlot?: React.ReactNode;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { activeWorkspace, getBusinessById, setActiveTab } = usePwa();

  const workspace = businessId
    ? getBusinessById(businessId)
    : activeWorkspace;

  const handleBack = () => {
    setActiveTab(backTab);
    router.push("/app");
  };

  const themeVars = {
    "--biz-accent": workspace.theme.accent,
    "--biz-accent-strong": workspace.theme.accentStrong,
    "--biz-on-accent": workspace.theme.onAccent,
    "--biz-soft": workspace.theme.soft,
    "--biz-soft-border": workspace.theme.softBorder,
    "--biz-badge-text": workspace.theme.badgeText,
  } as React.CSSProperties;

  return (
    <div
      style={themeVars}
      className="min-h-dvh w-full bg-[#efeee8] sm:py-5 flex justify-center text-[var(--ink)] selection:bg-[var(--biz-accent)] selection:text-[var(--biz-on-accent)]"
    >
      <div className="relative w-full max-w-[460px] min-h-dvh sm:min-h-[calc(100dvh-2.5rem)] sm:rounded-[38px] bg-[#f8f7f3] sm:shadow-[0_20px_60px_rgba(20,39,28,0.08)] sm:border sm:border-black/[0.06] overflow-x-hidden flex flex-col">
        {/* Soft Light-Mode Top Aura matching workspace */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-52 transition-all duration-500"
          style={{
            background: `radial-gradient(110% 80% at 20% 0%, ${workspace.theme.auraTop} 0%, ${workspace.theme.auraSecondary} 45%, rgba(248,247,243,0) 100%)`,
          }}
        />

        {/* Detail Header with Back Button (Insight / Payment Process style) */}
        <header
          className="sticky top-0 z-30 px-4 pb-3 flex items-center justify-between gap-3 backdrop-blur-md bg-[#f8f7f3]/80"
          style={{
            paddingTop: "max(0.85rem, env(safe-area-inset-top))",
          }}
        >
          <button
            type="button"
            onClick={handleBack}
            aria-label="Back"
            className="w-10 h-10 rounded-full bg-white shadow-[0_4px_14px_rgba(20,39,28,0.05)] border border-black/[0.05] flex items-center justify-center text-[var(--ink)] active:scale-95 transition shrink-0"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
          </button>

          <h1 className="font-outfit font-semibold text-[16px] text-[var(--ink)] truncate text-center flex-1">
            {title}
          </h1>

          <div className="w-10 h-10 flex items-center justify-end shrink-0">
            {rightSlot ?? <WorkspaceIcon workspace={workspace} size="sm" />}
          </div>
        </header>

        {/* Scrollable Detail Body */}
        <main className="relative z-10 flex-1 px-4 pb-8 pt-1 space-y-3.5">
          {children}
        </main>

        {/* Optional Sticky Footer (e.g. Reply composer) */}
        {footerSlot && (
          <div
            className="sticky bottom-0 z-30 px-4 pt-2.5 bg-[#f8f7f3]/90 backdrop-blur-md border-t border-black/[0.05]"
            style={{
              paddingBottom: "max(0.9rem, env(safe-area-inset-bottom))",
            }}
          >
            {footerSlot}
          </div>
        )}
      </div>
    </div>
  );
}
