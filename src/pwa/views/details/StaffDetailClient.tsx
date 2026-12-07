"use client";

import React from "react";
import { usePwa } from "../../context";
import { StaffMember } from "../../types";
import { DetailPageShell } from "../../components/DetailPageShell";

const STAFF_STATUS_META: Record<
  StaffMember["status"],
  { label: string; cls: string }
> = {
  on_site: { label: "On Site", cls: "bg-emerald-100 text-emerald-800" },
  in_transit: { label: "In Transit", cls: "bg-amber-100 text-amber-800" },
  available: { label: "Available", cls: "bg-sky-100 text-sky-800" },
  off_duty: { label: "Off Duty", cls: "bg-neutral-100 text-neutral-600" },
};

export function StaffDetailClient({ id }: { id: string }) {
  const { staff, updateStaffStatus, activeWorkspace, getBusinessById } =
    usePwa();

  const member = staff.find((s) => s.id === id);

  if (!member) {
    return (
      <DetailPageShell title="Staff Profile" backTab="team">
        <div className="rounded-[24px] bg-white p-6 text-center border border-black/[0.04]">
          <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
            Staff member not found
          </p>
        </div>
      </DetailPageShell>
    );
  }

  const primaryBiz = getBusinessById(member.businessIds[0] || "pruning");

  return (
    <DetailPageShell
      title="Staff Profile"
      backTab="team"
      businessId={member.businessIds[0]}
    >
      <section className="rounded-[26px] bg-white p-5 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5 min-w-0">
            <span
              className="w-13 h-13 rounded-2xl font-outfit font-bold text-base flex items-center justify-center shrink-0"
              style={{
                backgroundColor: primaryBiz.theme.soft,
                color: primaryBiz.theme.badgeText,
              }}
            >
              {member.initials}
            </span>
            <div className="min-w-0">
              <h2 className="font-outfit text-xl font-semibold text-[var(--ink)] truncate">
                {member.name}
              </h2>
              <p className="text-xs text-[var(--slate)] truncate mt-0.5">
                {member.role}
              </p>
            </div>
          </div>

          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
              STAFF_STATUS_META[member.status].cls
            }`}
          >
            {STAFF_STATUS_META[member.status].label}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${member.phone.replace(/\s+/g, "")}`}
            className="py-2.5 rounded-full text-xs font-semibold text-center shadow-xs"
            style={{
              backgroundColor: activeWorkspace.theme.accent,
              color: activeWorkspace.theme.onAccent,
            }}
          >
            Call {member.phone}
          </a>
          <a
            href={`mailto:${member.email}`}
            className="py-2.5 rounded-full bg-[#f4f3ed] text-xs font-semibold text-center text-[var(--ink)]"
          >
            Email
          </a>
        </div>

        <div className="rounded-2xl bg-[#f7f6f1] p-4 space-y-2.5 text-xs">
          <div className="flex justify-between gap-3">
            <span className="text-[var(--slate)] shrink-0">Location</span>
            <span className="font-semibold text-right">
              {member.currentLocation}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-[var(--slate)] shrink-0">Vehicle</span>
            <span className="font-semibold text-right">
              {member.vehicleLabel}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-[var(--slate)] shrink-0">Workspaces</span>
            <span className="font-semibold text-right">
              {member.businessIds
                .map((bid) => getBusinessById(bid).shortName)
                .join(", ")}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Completed This Week</span>
            <span className="font-bold">{member.completedJobsWeek} jobs</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {member.certifications.map((cert) => (
            <span
              key={cert}
              className="px-3 py-1 rounded-full bg-[#f4f3ed] text-xs font-medium text-[var(--ink)]"
            >
              {cert}
            </span>
          ))}
        </div>
      </section>

      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04]">
        <div className="grid grid-cols-2 gap-2">
          {(["on_site", "in_transit", "available", "off_duty"] as const).map(
            (st) => {
              const active = member.status === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => updateStaffStatus(member.id, st)}
                  className={`py-2.5 rounded-full text-xs font-semibold border transition ${
                    active
                      ? "border-transparent shadow-xs"
                      : "border-black/10 text-[var(--slate)]"
                  }`}
                  style={
                    active
                      ? {
                          backgroundColor: primaryBiz.theme.accent,
                          color: primaryBiz.theme.onAccent,
                        }
                      : undefined
                  }
                >
                  {STAFF_STATUS_META[st].label}
                </button>
              );
            }
          )}
        </div>
      </section>
    </DetailPageShell>
  );
}
