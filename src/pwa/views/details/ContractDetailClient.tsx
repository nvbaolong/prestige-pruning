"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { usePwa } from "../../context";
import { ContractAttachment, ContractStatus } from "../../types";
import { DetailPageShell } from "../../components/DetailPageShell";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function inferAttachmentType(name: string): "pdf" | "image" | "doc" {
  const lower = name.toLowerCase();
  if (lower.endsWith(".pdf")) return "pdf";
  if (/\.(png|jpg|jpeg|webp|heic)$/.test(lower)) return "image";
  return "doc";
}

function StatusPill({ status }: { status: ContractStatus }) {
  if (status === "signed") {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">
        Signed
      </span>
    );
  }
  if (status === "awaiting_signature") {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-bold">
        To Sign
      </span>
    );
  }
  if (status === "completed") {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 text-[11px] font-bold">
        Completed
      </span>
    );
  }
  return (
    <span className="px-2.5 py-0.5 rounded-full bg-[#f4f3ed] text-[var(--slate)] text-[11px] font-bold">
      Draft
    </span>
  );
}

export function ContractDetailClient({ id }: { id: string }) {
  const {
    contracts,
    updateContractStatus,
    toggleContractMilestone,
    attachFilesToContract,
    getBusinessById,
  } = usePwa();

  const [signerName, setSignerName] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const contract = contracts.find((c) => c.id === id);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  if (!contract) {
    return (
      <DetailPageShell title="Contract" backTab="contracts">
        <div className="rounded-[24px] bg-white p-6 text-center border border-black/[0.04]">
          <p className="font-outfit font-semibold text-sm text-[var(--ink)]">
            Contract not found
          </p>
        </div>
      </DetailPageShell>
    );
  }

  const biz = getBusinessById(contract.businessId);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    const converted: ContractAttachment[] = Array.from(fileList).map(
      (f, idx) => ({
        id: `att-${Date.now()}-${idx}`,
        name: f.name,
        sizeLabel: formatBytes(f.size),
        uploadedAt: "Just now",
        type: inferAttachmentType(f.name),
      })
    );
    attachFilesToContract(contract.id, converted);
    showToast(`Uploaded ${converted.length} file(s)`);
    e.target.value = "";
  };

  return (
    <DetailPageShell
      title={contract.code}
      backTab="contracts"
      businessId={contract.businessId}
    >
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-16 inset-x-0 z-50 mx-auto w-fit rounded-full px-4 py-2 text-xs font-semibold shadow-md border border-black/[0.06] bg-white text-[var(--ink)]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Card */}
      <section className="rounded-[26px] bg-white p-5 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span
            className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
            style={{
              backgroundColor: biz.theme.soft,
              color: biz.theme.badgeText,
            }}
          >
            {biz.shortName}
          </span>
          <StatusPill status={contract.status} />
        </div>

        <h2 className="font-outfit text-xl font-semibold text-[var(--ink)] leading-snug">
          {contract.title}
        </h2>

        <div className="rounded-2xl bg-[#f7f6f1] p-3.5 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Client</span>
            <span className="font-semibold">{contract.clientName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Email</span>
            <span className="font-semibold">{contract.clientEmail}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[var(--slate)]">Suburb</span>
            <span className="font-semibold">{contract.suburb}</span>
          </div>
          {contract.valueAud > 0 && (
            <div className="flex justify-between">
              <span className="text-[var(--slate)]">Total Value</span>
              <span className="font-outfit font-bold text-sm">
                ${contract.valueAud.toLocaleString()}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* Milestones */}
      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-2.5">
        <span className="text-xs font-semibold text-[var(--ink)] px-1">
          Milestones
        </span>

        {contract.milestones.map((ms) => (
          <button
            key={ms.id}
            type="button"
            onClick={() => toggleContractMilestone(contract.id, ms.id)}
            className="w-full flex items-center justify-between gap-2 rounded-2xl bg-[#f7f6f1] p-3 text-left"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span
                className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-bold shrink-0"
                style={
                  ms.done
                    ? {
                        backgroundColor: biz.theme.accent,
                        color: biz.theme.onAccent,
                      }
                    : { backgroundColor: "#ffffff", color: "#666" }
                }
              >
                {ms.done ? "✓" : ""}
              </span>
              <span
                className={`text-xs truncate ${
                  ms.done
                    ? "line-through text-[var(--slate)]"
                    : "font-medium text-[var(--ink)]"
                }`}
              >
                {ms.label}
              </span>
            </div>
            <span className="text-xs font-semibold text-[var(--ink)] shrink-0">
              {ms.amountLabel}
            </span>
          </button>
        ))}
      </section>

      {/* Files & Upload */}
      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04] space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-semibold text-[var(--ink)]">
            Files ({contract.attachments.length})
          </span>
          <input
            ref={fileRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,image/*"
            onChange={handleUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="text-xs font-semibold px-3 py-1 rounded-full"
            style={{
              backgroundColor: biz.theme.soft,
              color: biz.theme.badgeText,
            }}
          >
            + Upload
          </button>
        </div>

        <div className="space-y-1.5">
          {contract.attachments.map((att) => (
            <div
              key={att.id}
              className="rounded-2xl bg-[#f7f6f1] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
            >
              <span className="font-medium text-[var(--ink)] truncate">
                📄 {att.name}
              </span>
              <span className="text-[11px] text-[var(--slate)] shrink-0">
                {att.sizeLabel}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Signature / Completion */}
      <section className="rounded-[24px] bg-white p-4 shadow-[0_6px_24px_rgba(20,39,28,0.04)] border border-black/[0.04]">
        {contract.status !== "signed" && contract.status !== "completed" ? (
          <div className="space-y-2.5">
            <input
              type="text"
              value={signerName}
              onChange={(e) => setSignerName(e.target.value)}
              placeholder={`Signer (${contract.clientName})`}
              className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)] focus:outline-none"
            />
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  updateContractStatus(
                    contract.id,
                    "signed",
                    `${signerName.trim() || contract.clientName} (e-Signed)`
                  );
                  setSignerName("");
                  showToast(`${contract.code} signed`);
                }}
                className="flex-1 py-2.5 rounded-full text-xs font-semibold shadow-xs"
                style={{
                  backgroundColor: biz.theme.accent,
                  color: biz.theme.onAccent,
                }}
              >
                Sign Contract
              </button>
              <button
                type="button"
                onClick={() => showToast("Reminder sent")}
                className="px-4 py-2.5 rounded-full bg-[#f4f3ed] text-xs font-semibold text-[var(--ink)]"
              >
                Remind
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-emerald-800">
              {contract.signedBy || "Signed"}
            </span>
            {contract.status !== "completed" && (
              <button
                type="button"
                onClick={() => {
                  updateContractStatus(contract.id, "completed");
                  showToast("Completed");
                }}
                className="px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold"
              >
                Mark Complete
              </button>
            )}
          </div>
        )}
      </section>
    </DetailPageShell>
  );
}
