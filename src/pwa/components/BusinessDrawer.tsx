"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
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
  } = usePwa();

  const [addingOpen, setAddingOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newColor, setNewColor] = useState(PRESET_COLORS[3]);

  const allCounts = getWorkspaceCounts("all");

  const handleSelect = (id: string) => {
    setActiveBusinessId(id);
    setLeftDrawerOpen(false);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    addBusinessWorkspace(newName.trim(), "", newColor);
    setNewName("");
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
            className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 28, stiffness: 300 }}
            className="relative z-10 flex h-full w-[84vw] max-w-[330px] flex-col bg-[#f8f7f3] text-[var(--ink)] shadow-2xl border-r border-black/[0.06]"
            style={{
              paddingTop: "max(1.1rem, env(safe-area-inset-top))",
              paddingBottom: "max(1.1rem, env(safe-area-inset-bottom))",
            }}
          >
            {/* Clean Light Header */}
            <div className="flex items-center justify-between px-5 pb-3.5 border-b border-black/[0.06]">
              <h2 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                Workspaces
              </h2>
              <button
                type="button"
                onClick={() => setLeftDrawerOpen(false)}
                className="w-8 h-8 rounded-full bg-white border border-black/[0.06] flex items-center justify-center text-[var(--slate)] hover:text-[var(--ink)] transition"
                aria-label="Close panel"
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

            {/* Workspace List (Clean Slack-style Light Mode) */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-2">
              {/* All Businesses */}
              <button
                type="button"
                onClick={() => handleSelect("all")}
                className={`relative w-full text-left rounded-[22px] p-3 transition-all flex items-center gap-3 border ${
                  activeBusinessId === "all"
                    ? "bg-white border-black/[0.09] shadow-[0_6px_20px_rgba(20,39,28,0.06)]"
                    : "bg-white/60 border-black/[0.03] hover:bg-white"
                }`}
              >
                {activeBusinessId === "all" && (
                  <span
                    className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full"
                    style={{ backgroundColor: ALL_WORKSPACE.theme.accent }}
                  />
                )}
                <WorkspaceIcon workspace={ALL_WORKSPACE} size="lg" />
                <div className="min-w-0 flex-1 flex items-center justify-between gap-2">
                  <span className="font-outfit font-semibold text-[15px] text-[var(--ink)] truncate">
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
              </button>

              {/* Individual Businesses */}
              {businesses.map((biz) => {
                const counts = getWorkspaceCounts(biz.id);
                const isSelected = activeBusinessId === biz.id;

                return (
                  <button
                    key={biz.id}
                    type="button"
                    onClick={() => handleSelect(biz.id)}
                    className={`relative w-full text-left rounded-[22px] p-3 transition-all flex items-center gap-3 border ${
                      isSelected
                        ? "bg-white border-black/[0.09] shadow-[0_6px_20px_rgba(20,39,28,0.06)]"
                        : "bg-white/60 border-black/[0.03] hover:bg-white"
                    }`}
                  >
                    {isSelected && (
                      <span
                        className="absolute left-0 top-3 bottom-3 w-1 rounded-r-full"
                        style={{ backgroundColor: biz.theme.accent }}
                      />
                    )}

                    <WorkspaceIcon workspace={biz} size="lg" />

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-outfit text-[15px] truncate ${
                            counts.totalBadge > 0 || isSelected
                              ? "font-semibold text-[var(--ink)]"
                              : "font-medium text-[var(--slate)]"
                          }`}
                        >
                          {biz.name}
                        </span>

                        {counts.totalBadge > 0 && (
                          <span
                            className="shrink-0 min-w-[24px] h-[22px] px-2 rounded-full text-[11.5px] font-bold inline-flex items-center justify-center"
                            style={{
                              backgroundColor: biz.theme.accent,
                              color: biz.theme.onAccent,
                            }}
                          >
                            {counts.totalBadge}
                          </span>
                        )}
                      </div>

                      {counts.totalBadge > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1">
                          {counts.todoCount > 0 && (
                            <span
                              className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                              style={{
                                backgroundColor: biz.theme.soft,
                                color: biz.theme.badgeText,
                              }}
                            >
                              {counts.todoCount} to-do
                            </span>
                          )}
                          {counts.unreadInbox > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-[#f2f1eb] text-[10px] font-semibold text-[var(--slate)]">
                              {counts.unreadInbox} inbox
                            </span>
                          )}
                          {counts.openTickets > 0 && (
                            <span className="px-2 py-0.5 rounded-full bg-rose-50 text-[10px] font-semibold text-rose-700">
                              {counts.openTickets} ticket
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </button>
                );
              })}

              {/* Minimal Add Workspace */}
              {addingOpen ? (
                <form
                  onSubmit={handleCreate}
                  className="mt-2 rounded-[22px] bg-white p-3.5 space-y-2.5 border border-black/[0.07] shadow-xs"
                >
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    placeholder="Workspace name"
                    className="w-full rounded-xl bg-[#f6f5f0] px-3 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--slate)]/60 focus:outline-none"
                    required
                  />
                  <div className="flex items-center gap-2">
                    {PRESET_COLORS.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        onClick={() => setNewColor(hex)}
                        className={`w-6 h-6 rounded-full transition-transform ${
                          newColor === hex
                            ? "scale-110 ring-2 ring-[var(--ink)]"
                            : "opacity-75"
                        }`}
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      className="flex-1 rounded-full bg-[var(--ink)] text-white py-2 text-xs font-semibold"
                    >
                      Add
                    </button>
                    <button
                      type="button"
                      onClick={() => setAddingOpen(false)}
                      className="px-3 py-2 rounded-full bg-[#f2f1eb] text-xs text-[var(--slate)]"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <button
                  type="button"
                  onClick={() => setAddingOpen(true)}
                  className="w-full mt-1 rounded-[20px] border border-dashed border-black/15 py-2.5 px-4 text-xs font-semibold text-[var(--slate)] hover:text-[var(--ink)] hover:bg-white/60 flex items-center justify-center gap-1.5 transition"
                >
                  <span>+</span>
                  <span>New Workspace</span>
                </button>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
