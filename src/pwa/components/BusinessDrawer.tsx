"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { ALL_WORKSPACE } from "../data";
import { usePwa } from "../context";
import { WorkspaceIcon } from "./WorkspaceIcon";

const PRESET_COLORS = ["#9ccb3b", "#f2c230", "#2e5e76", "#d97757", "#6d5dfc"];

export function BusinessDrawer() {
  const {
    businesses,
    activeBusinessId,
    setActiveBusinessId,
    leftDrawerOpen,
    setLeftDrawerOpen,
    getWorkspaceCounts,
    addBusinessWorkspace,
    cycleBusinessStatusLabel,
  } = usePwa();

  const [addingOpen, setAddingOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newTagline, setNewTagline] = useState("");
  const [newColor, setNewColor] = useState(PRESET_COLORS[3]);

  const allCounts = getWorkspaceCounts("all");

  const handleSelect = (id: string) => {
    setActiveBusinessId(id);
    setLeftDrawerOpen(false);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addBusinessWorkspace(newName.trim(), newTagline.trim(), newColor);
    setNewName("");
    setNewTagline("");
    setAddingOpen(false);
    setLeftDrawerOpen(false);
  };

  return (
    <AnimatePresence>
      {leftDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.button
            type="button"
            aria-label="Close workspace drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLeftDrawerOpen(false)}
            className="fixed inset-0 bg-black/45 backdrop-blur-[3px]"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative z-10 flex h-full w-[86vw] max-w-[350px] flex-col bg-[#131d17] text-white shadow-2xl"
            style={{
              paddingTop: "max(1.1rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.1rem, env(safe-area-inset-bottom))",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 pb-4 border-b border-white/10">
              <div>
                <p className="text-[11px] uppercase tracking-[0.14em] text-white/45 font-medium">
                  Workspaces
                </p>
                <h2 className="font-outfit text-lg font-semibold tracking-tight text-white">
                  Prestige Operations
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setLeftDrawerOpen(false)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/15 flex items-center justify-center text-white/80 transition"
                aria-label="Close panel"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            {/* Scrollable workspace list */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-2">
              {/* All Businesses Unified Row */}
              <button
                type="button"
                onClick={() => handleSelect("all")}
                className={`group relative w-full text-left rounded-[22px] p-3.5 transition-all flex items-center gap-3.5 ${
                  activeBusinessId === "all"
                    ? "bg-white/14 ring-1 ring-white/25 shadow-lg"
                    : "bg-white/[0.04] hover:bg-white/[0.08]"
                }`}
              >
                {activeBusinessId === "all" && (
                  <span
                    className="absolute left-0 top-3.5 bottom-3.5 w-1 rounded-r-full"
                    style={{ backgroundColor: ALL_WORKSPACE.theme.accent }}
                  />
                )}
                <WorkspaceIcon workspace={ALL_WORKSPACE} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-outfit font-semibold text-[15px] text-white truncate">
                      All Businesses
                    </span>
                    {allCounts.totalBadge > 0 && (
                      <span
                        className="shrink-0 min-w-[24px] h-[22px] px-2 rounded-full text-[11.5px] font-bold inline-flex items-center justify-center"
                        style={{
                          backgroundColor: ALL_WORKSPACE.theme.accent,
                          color: ALL_WORKSPACE.theme.onAccent,
                        }}
                      >
                        {allCounts.totalBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-white/55 truncate mt-0.5">
                    {businesses.length} workspaces · {allCounts.todoCount} to-dos ·{" "}
                    {allCounts.unreadInbox} unread
                  </p>
                </div>
              </button>

              <div className="pt-2 pb-1 px-2 flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/40">
                  Business Channels
                </span>
                <span className="text-[11px] text-white/40">
                  To-do &amp; Unread
                </span>
              </div>

              {/* Individual Business Workspaces (Slack-style) */}
              {businesses.map((biz) => {
                const counts = getWorkspaceCounts(biz.id);
                const isSelected = activeBusinessId === biz.id;

                return (
                  <div
                    key={biz.id}
                    className={`relative rounded-[22px] p-3.5 transition-all ${
                      isSelected
                        ? "bg-white/14 ring-1 ring-white/25 shadow-lg"
                        : "bg-white/[0.04] hover:bg-white/[0.08]"
                    }`}
                  >
                    {/* Slack-style active indicator rail */}
                    {isSelected && (
                      <span
                        className="absolute left-0 top-3.5 bottom-3.5 w-1 rounded-r-full"
                        style={{ backgroundColor: biz.theme.accentOnDark }}
                      />
                    )}

                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleSelect(biz.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") handleSelect(biz.id);
                      }}
                      className="flex items-start gap-3.5 cursor-pointer"
                    >
                      <WorkspaceIcon workspace={biz} size="lg" />

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-outfit text-[15px] truncate ${
                              counts.totalBadge > 0 || isSelected
                                ? "font-semibold text-white"
                                : "font-medium text-white/75"
                            }`}
                          >
                            {biz.name}
                          </span>

                          {/* Slack-style counter pill */}
                          {counts.totalBadge > 0 ? (
                            <span
                              className="shrink-0 min-w-[24px] h-[22px] px-2 rounded-full text-[11.5px] font-bold inline-flex items-center justify-center shadow-sm"
                              style={{
                                backgroundColor: biz.theme.accentOnDark,
                                color: biz.theme.onAccentOnDark,
                              }}
                            >
                              {counts.totalBadge}
                            </span>
                          ) : (
                            <span className="text-[11px] text-white/35 font-medium">
                              Clear
                            </span>
                          )}
                        </div>

                        <p className="text-xs text-white/55 truncate mt-0.5">
                          #{biz.handle}
                        </p>

                        {/* Sub-counter breakdown pills like Slack mentions/threads */}
                        <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                          {counts.todoCount > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10.5px] font-medium text-white/90">
                              {counts.todoCount} to-do{counts.todoCount > 1 ? "s" : ""}
                            </span>
                          )}
                          {counts.unreadInbox > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10.5px] font-medium text-white/90">
                              {counts.unreadInbox} msg{counts.unreadInbox > 1 ? "s" : ""}
                            </span>
                          )}
                          {counts.openTickets > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-rose-500/25 text-[10.5px] font-medium text-rose-200">
                              {counts.openTickets} ticket{counts.openTickets > 1 ? "s" : ""}
                            </span>
                          )}
                          {counts.pendingContracts > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-amber-400/20 text-[10.5px] font-medium text-amber-200">
                              {counts.pendingContracts} sign
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Operational state switcher + live website link */}
                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 text-[11px]">
                      <button
                        type="button"
                        onClick={() => cycleBusinessStatusLabel(biz.id)}
                        className="inline-flex items-center gap-1.5 text-white/70 hover:text-white truncate"
                        title="Tap to cycle operational state"
                      >
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: biz.theme.accentOnDark }}
                        />
                        <span className="truncate">{biz.operationalStatusLabel}</span>
                      </button>

                      <Link
                        href={biz.websitePath}
                        onClick={() => setLeftDrawerOpen(false)}
                        className="shrink-0 text-white/45 hover:text-white/90 inline-flex items-center gap-1"
                      >
                        <span>Site</span>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                          <path d="M7 17 17 7M9 7h8v8" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                );
              })}

              {/* Add Workspace Form / Button */}
              {addingOpen ? (
                <form
                  onSubmit={handleCreate}
                  className="mt-3 rounded-[22px] bg-white/10 p-3.5 space-y-2.5 border border-white/15"
                >
                  <p className="text-xs font-semibold text-white">
                    New Business Workspace
                  </p>
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Business name (e.g. Prestige Stump)"
                    className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
                    required
                  />
                  <input
                    type="text"
                    value={newTagline}
                    onChange={(e) => setNewTagline(e.target.value)}
                    placeholder="Specialty / tagline"
                    className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-white/40"
                  />
                  <div className="flex items-center gap-2 pt-0.5">
                    <span className="text-[11px] text-white/60">Theme:</span>
                    {PRESET_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setNewColor(hex)}
                        className={`w-6 h-6 rounded-full transition-transform ${
                          newColor === hex ? "scale-110 ring-2 ring-white" : "opacity-75"
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="submit"
                      className="flex-1 rounded-full bg-white text-[#14271c] py-2 text-xs font-semibold"
                    >
                      Create Workspace
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddingOpen(false)}
                      className="px-3 py-2 rounded-full bg-white/10 text-xs text-white/75"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingOpen(true)}
                  className="w-full mt-2 rounded-[20px] border border-dashed border-white/20 py-3 px-4 text-xs font-medium text-white/70 hover:text-white hover:border-white/40 flex items-center justify-center gap-2 transition"
                >
                  <span className="text-base leading-none">+</span>
                  <span>Add Business Workspace</span>
                </button>
              )}
            </div>

            {/* Footer Account Status */}
            <div className="px-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/55">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-[#9ccb3b] text-[#14271c] font-outfit font-bold text-xs flex items-center justify-center">
                  PP
                </span>
                <div>
                  <p className="text-white font-medium text-xs leading-tight">
                    Prestige Admin
                  </p>
                  <p className="text-[11px] text-white/45">
                    0439 866 225 · Synced
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
