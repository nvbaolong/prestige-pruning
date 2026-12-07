"use client";

import React from "react";
import { BusinessWorkspace } from "../types";

export function WorkspaceIcon({
  workspace,
  size = "md",
}: {
  workspace: BusinessWorkspace;
  size?: "sm" | "md" | "lg";
}) {
  const dims =
    size === "sm"
      ? "w-7 h-7 rounded-full text-xs"
      : size === "lg"
      ? "w-11 h-11 rounded-2xl text-base"
      : "w-9 h-9 rounded-xl text-sm";

  const iconSize = size === "sm" ? 14 : size === "lg" ? 20 : 17;

  return (
    <span
      className={`${dims} inline-flex items-center justify-center shrink-0 font-outfit font-semibold transition-colors`}
      style={{
        backgroundColor:
          workspace.id === "all" ? workspace.theme.dark : workspace.theme.accent,
        color:
          workspace.id === "all"
            ? workspace.theme.accentOnDark
            : workspace.theme.onAccent,
      }}
    >
      {workspace.iconType === "grid" && (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="13.5" y="3" width="7.5" height="7.5" rx="2" />
          <rect x="3" y="13.5" width="7.5" height="7.5" rx="2" />
          <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" />
        </svg>
      )}
      {workspace.iconType === "tree" && (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M12 22v-7" />
          <path d="M12 3c-3.8 2.4-6 5.9-5 9.6.7 2.4 2.7 3.9 5 3.9s4.3-1.5 5-3.9C18 8.9 15.8 5.4 12 3Z" />
          <path d="M9.5 12.5 12 15l2.5-2.5" />
        </svg>
      )}
      {workspace.iconType === "hedge" && (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="8" width="18" height="9" rx="4.5" />
          <path d="M7 17v4" />
          <path d="M12 17v4" />
          <path d="M17 17v4" />
          <path d="M8 5h8" />
        </svg>
      )}
      {workspace.iconType === "report" && (
        <svg
          width={iconSize}
          height={iconSize}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
          <path d="m9 15 2 2 4-4" />
        </svg>
      )}
    </span>
  );
}
