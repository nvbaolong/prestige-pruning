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
      ? "w-8 h-8 rounded-full p-1.5"
      : size === "lg"
      ? "w-11 h-11 rounded-2xl p-2"
      : "w-9 h-9 rounded-xl p-1.5";

  return (
    <span
      className={`${dims} inline-flex items-center justify-center shrink-0 border transition-colors`}
      style={{
        backgroundColor: workspace.theme.soft,
        borderColor: workspace.theme.softBorder,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={workspace.logoSrc}
        alt={workspace.name}
        className="w-full h-full object-contain"
      />
    </span>
  );
}
