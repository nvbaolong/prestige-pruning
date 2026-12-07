"use client";

import React from "react";
import { usePwa } from "@/pwa/context";
import { DetailPageShell } from "@/pwa/components/DetailPageShell";

export default function ConnectedAccountsPage() {
  const { accounts, toggleAccountConnection, activeWorkspace } = usePwa();

  return (
    <DetailPageShell title="Connected Accounts" backTab="inbox">
      <section className="space-y-2.5">
        {accounts.map((acc) => (
          <div
            key={acc.id}
            className="rounded-[22px] bg-white p-4 border border-black/[0.04] shadow-[0_4px_18px_rgba(20,39,28,0.035)] flex items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <p className="font-outfit font-semibold text-sm text-[var(--ink)] truncate">
                {acc.label}
              </p>
              <p className="text-xs text-[var(--slate)] truncate mt-0.5">
                {acc.handle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleAccountConnection(acc.id)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 transition ${
                acc.connected
                  ? ""
                  : "bg-[#f4f3ed] text-[var(--slate)]"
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
      </section>
    </DetailPageShell>
  );
}
