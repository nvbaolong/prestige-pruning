"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { usePwa } from "../context";
import {
  ContractAttachment,
  ContractCategory,
  ContractStatus,
} from "../types";

const STATUS_TABS: { id: "all" | ContractStatus; label: string }[] = [
  { id: "all", label: "All" },
  { id: "awaiting_signature", label: "To Sign" },
  { id: "signed", label: "Signed" },
  { id: "draft", label: "Drafts" },
];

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

export function ContractsView() {
  const {
    businesses,
    activeBusinessId,
    activeWorkspace,
    todayISO,
    contracts,
    addContract,
    getBusinessById,
  } = usePwa();

  const [statusFilter, setStatusFilter] = useState<"all" | ContractStatus>(
    "all"
  );
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [clientName, setClientName] = useState("");
  const [clientEmail, setClientEmail] = useState("");
  const [suburb, setSuburb] = useState("");
  const [valueAud, setValueAud] = useState("1450");
  const [category, setCategory] =
    useState<ContractCategory>("service_agreement");
  const [bizChoice, setBizChoice] = useState<string>(
    activeBusinessId === "all" ? "pruning" : activeBusinessId
  );
  const [stagedFiles, setStagedFiles] = useState<ContractAttachment[]>([]);

  const quickUploadRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2400);
  };

  const workspaceContracts = useMemo(() => {
    return contracts.filter(
      (c) => activeBusinessId === "all" || c.businessId === activeBusinessId
    );
  }, [contracts, activeBusinessId]);

  const filteredContracts = useMemo(() => {
    return workspaceContracts.filter(
      (c) => statusFilter === "all" || c.status === statusFilter
    );
  }, [workspaceContracts, statusFilter]);

  const totalValue = workspaceContracts.reduce((sum, c) => sum + c.valueAud, 0);
  const awaitingCount = workspaceContracts.filter(
    (c) => c.status === "awaiting_signature"
  ).length;
  const signedCount = workspaceContracts.filter(
    (c) => c.status === "signed" || c.status === "completed"
  ).length;
  const totalDocs = workspaceContracts.reduce(
    (sum, c) => sum + c.attachments.length,
    0
  );

  const handleQuickFilesPicked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0) return;
    const converted: ContractAttachment[] = Array.from(fileList).map(
      (f, idx) => ({
        id: `up-${Date.now()}-${idx}`,
        name: f.name,
        sizeLabel: formatBytes(f.size),
        uploadedAt: "Just now",
        type: inferAttachmentType(f.name),
      })
    );
    setStagedFiles((prev) => [...converted, ...prev]);
    if (!title) {
      const base = fileList[0].name
        .replace(/\.[^.]+$/, "")
        .replace(/[-_]+/g, " ");
      setTitle(base.charAt(0).toUpperCase() + base.slice(1));
    }
    setBizChoice(activeBusinessId === "all" ? "pruning" : activeBusinessId);
    setUploadModalOpen(true);
    e.target.value = "";
  };

  const handleCreateContract = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const numericVal = Number(valueAud.replace(/[^0-9.]/g, "")) || 0;
    const targetBiz = activeBusinessId === "all" ? bizChoice : activeBusinessId;

    addContract({
      businessId: targetBiz,
      title: title.trim(),
      clientName: clientName.trim() || "Client",
      clientEmail: clientEmail.trim() || "client@email.com.au",
      suburb: suburb.trim() || "Melbourne NE",
      category,
      status: "awaiting_signature",
      valueAud: numericVal,
      createdDate: todayISO,
      dueDate: todayISO,
      complianceChecks: {
        swmsReady: true,
        insuranceAttached: true,
        permitVerified: category === "council_permit",
      },
      milestones:
        numericVal > 0
          ? [
              {
                id: `ms-a-${Date.now()}`,
                label: "Deposit (30%)",
                amountLabel: `$${Math.round(numericVal * 0.3).toLocaleString()}`,
                done: false,
              },
              {
                id: `ms-b-${Date.now()}`,
                label: "Completion (70%)",
                amountLabel: `$${Math.round(numericVal * 0.7).toLocaleString()}`,
                done: false,
              },
            ]
          : [
              {
                id: `ms-c-${Date.now()}`,
                label: "Sign-off",
                amountLabel: "Required",
                done: false,
              },
            ],
      attachments:
        stagedFiles.length > 0
          ? stagedFiles
          : [
              {
                id: `att-gen-${Date.now()}`,
                name: `${title.trim().replace(/\s+/g, "-")}.pdf`,
                sizeLabel: "640 KB",
                uploadedAt: "Just now",
                type: "pdf",
              },
            ],
      notes: "",
    });

    setTitle("");
    setClientName("");
    setClientEmail("");
    setSuburb("");
    setStagedFiles([]);
    setUploadModalOpen(false);
    showToast("Contract saved");
  };

  return (
    <div className="space-y-3.5">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="fixed top-16 inset-x-0 z-50 mx-auto w-fit max-w-[90vw] rounded-full px-4 py-2 text-xs font-semibold shadow-md border border-black/[0.06] bg-white text-[var(--ink)]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Bar */}
      <section className="rounded-[24px] bg-white p-3.5 shadow-[0_6px_22px_rgba(20,39,28,0.04)] border border-black/[0.04] flex items-center justify-between gap-2">
        <h1 className="font-outfit text-lg font-semibold text-[var(--ink)] pl-0.5">
          Contracts
        </h1>

        <div className="flex items-center gap-1.5">
          <input
            ref={quickUploadRef}
            type="file"
            multiple
            accept=".pdf,.doc,.docx,image/*"
            onChange={handleQuickFilesPicked}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => quickUploadRef.current?.click()}
            className="h-8 px-3.5 rounded-full text-xs font-semibold transition active:scale-95"
            style={{
              backgroundColor: activeWorkspace.theme.accent,
              color: activeWorkspace.theme.onAccent,
            }}
          >
            Upload
          </button>
          <button
            type="button"
            onClick={() => {
              setStagedFiles([]);
              setBizChoice(
                activeBusinessId === "all" ? "pruning" : activeBusinessId
              );
              setUploadModalOpen(true);
            }}
            className="w-8 h-8 rounded-full bg-[#f4f3ed] hover:bg-black/[0.06] flex items-center justify-center text-base font-bold text-[var(--ink)]"
            aria-label="New contract"
          >
            +
          </button>
        </div>
      </section>

      {/* 2x2 Bento Summary */}
      <section className="grid grid-cols-2 gap-2.5">
        <div
          className="rounded-[22px] p-4 border transition-colors"
          style={{
            backgroundColor: activeWorkspace.theme.soft,
            borderColor: activeWorkspace.theme.softBorder,
          }}
        >
          <span
            className="text-xs font-semibold"
            style={{ color: activeWorkspace.theme.badgeText }}
          >
            Total Value
          </span>
          <p className="font-outfit text-2xl font-bold text-[var(--ink)] mt-2">
            ${totalValue.toLocaleString()}
          </p>
        </div>

        <div className="rounded-[22px] bg-white p-4 border border-black/[0.04]">
          <span className="text-xs font-medium text-[var(--slate)]">
            To Sign
          </span>
          <p className="font-outfit text-2xl font-bold text-[var(--ink)] mt-2">
            {awaitingCount}
          </p>
        </div>

        <div className="rounded-[22px] bg-white p-4 border border-black/[0.04]">
          <span className="text-xs font-medium text-[var(--slate)]">
            Signed
          </span>
          <p className="font-outfit text-2xl font-bold text-[var(--ink)] mt-2">
            {signedCount}
          </p>
        </div>

        <div className="rounded-[22px] bg-white p-4 border border-black/[0.04]">
          <span className="text-xs font-medium text-[var(--slate)]">Files</span>
          <p className="font-outfit text-2xl font-bold text-[var(--ink)] mt-2">
            {totalDocs}
          </p>
        </div>
      </section>

      {/* Status Filter Pills */}
      <div className="rounded-full bg-white p-1 border border-black/[0.05] flex items-center gap-1">
        {STATUS_TABS.map((tab) => {
          const active = statusFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setStatusFilter(tab.id)}
              className={`flex-1 py-1.5 px-2.5 rounded-full text-xs font-semibold transition ${
                active ? "shadow-xs" : "text-[var(--slate)]"
              }`}
              style={
                active
                  ? {
                      backgroundColor: activeWorkspace.theme.accent,
                      color: activeWorkspace.theme.onAccent,
                    }
                  : undefined
              }
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Contracts List — Navigates to dedicated page /app/contracts/[id] */}
      <section className="space-y-2.5">
        {filteredContracts.map((c) => {
          const biz = getBusinessById(c.businessId);
          const doneMs = c.milestones.filter((m) => m.done).length;

          return (
            <Link
              key={c.id}
              href={`/app/contracts/${c.id}`}
              className="block w-full text-left rounded-[24px] bg-white p-4 border border-black/[0.04] shadow-[0_6px_20px_rgba(20,39,28,0.035)] space-y-2 transition hover:border-black/10"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className="px-2.5 py-0.5 rounded-full text-[10px] font-bold"
                  style={{
                    backgroundColor: biz.theme.soft,
                    color: biz.theme.badgeText,
                  }}
                >
                  {c.code} · {biz.shortName}
                </span>

                <ContractStatusPill status={c.status} />
              </div>

              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-outfit font-semibold text-[15px] text-[var(--ink)] leading-snug truncate">
                    {c.title}
                  </h3>
                  <p className="text-xs text-[var(--slate)] mt-0.5 truncate">
                    {c.clientName} · 📎 {c.attachments.length} · {doneMs}/
                    {c.milestones.length} stages
                  </p>
                </div>
                {c.valueAud > 0 && (
                  <span className="font-outfit font-bold text-sm text-[var(--ink)] shrink-0">
                    ${c.valueAud.toLocaleString()}
                  </span>
                )}
              </div>
            </Link>
          );
        })}
      </section>

      {/* New Contract Modal */}
      <AnimatePresence>
        {uploadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-center">
            <motion.button
              type="button"
              aria-label="Close upload modal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setUploadModalOpen(false)}
              className="fixed inset-0 bg-black/25 backdrop-blur-[2px]"
            />
            <motion.form
              onSubmit={handleCreateContract}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 320 }}
              className="relative z-10 w-full max-w-[460px] max-h-[86dvh] overflow-y-auto rounded-t-[32px] bg-white p-6 shadow-2xl space-y-3"
              style={{
                paddingBottom: "max(1.5rem, env(safe-area-inset-bottom))",
              }}
            >
              <div className="flex items-center justify-between">
                <h3 className="font-outfit text-lg font-semibold text-[var(--ink)]">
                  New Contract
                </h3>
                <button
                  type="button"
                  onClick={() => setUploadModalOpen(false)}
                  className="w-8 h-8 rounded-full bg-[#f4f3ed] flex items-center justify-center"
                >
                  ×
                </button>
              </div>

              {stagedFiles.length > 0 && (
                <div className="rounded-2xl bg-[#f6f5f0] p-3 space-y-1">
                  {stagedFiles.map((f) => (
                    <p
                      key={f.id}
                      className="text-xs font-medium text-[var(--ink)] truncate"
                    >
                      📎 {f.name} ({f.sizeLabel})
                    </p>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={() => quickUploadRef.current?.click()}
                className="w-full rounded-2xl border border-dashed border-black/15 py-2.5 text-xs font-semibold text-[var(--ink)] bg-[#faf9f5]"
              >
                + Attach Files
              </button>

              {activeBusinessId === "all" && (
                <select
                  value={bizChoice}
                  onChange={(e) => setBizChoice(e.target.value)}
                  className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs font-medium text-[var(--ink)]"
                >
                  {businesses.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.name}
                    </option>
                  ))}
                </select>
              )}

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contract title"
                className="w-full rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-sm text-[var(--ink)]"
                required
              />

              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="Client"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="email"
                  value={clientEmail}
                  onChange={(e) => setClientEmail(e.target.value)}
                  placeholder="Email"
                  className="rounded-2xl bg-[#f6f5f0] px-3.5 py-2.5 text-xs text-[var(--ink)]"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={suburb}
                  onChange={(e) => setSuburb(e.target.value)}
                  placeholder="Suburb"
                  className="rounded-2xl bg-[#f6f5f0] px-3 py-2.5 text-xs text-[var(--ink)]"
                />
                <input
                  type="text"
                  value={valueAud}
                  onChange={(e) => setValueAud(e.target.value)}
                  placeholder="Value ($)"
                  className="rounded-2xl bg-[#f6f5f0] px-3 py-2.5 text-xs text-[var(--ink)]"
                />
                <select
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value as ContractCategory)
                  }
                  className="rounded-2xl bg-[#f6f5f0] px-2.5 py-2.5 text-xs text-[var(--ink)]"
                >
                  <option value="service_agreement">Service</option>
                  <option value="strata_retainer">Retainer</option>
                  <option value="council_permit">Permit</option>
                  <option value="swms_compliance">SWMS</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full font-outfit font-semibold text-sm shadow-xs"
                style={{
                  backgroundColor: activeWorkspace.theme.accent,
                  color: activeWorkspace.theme.onAccent,
                }}
              >
                Save Contract
              </button>
            </motion.form>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContractStatusPill({ status }: { status: ContractStatus }) {
  if (status === "signed") {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
        Signed
      </span>
    );
  }
  if (status === "awaiting_signature") {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[10px] font-bold">
        To Sign
      </span>
    );
  }
  if (status === "completed") {
    return (
      <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 text-[10px] font-bold">
        Completed
      </span>
    );
  }
  return (
    <span className="px-2.5 py-0.5 rounded-full bg-[#f4f3ed] text-[var(--slate)] text-[10px] font-bold">
      Draft
    </span>
  );
}
