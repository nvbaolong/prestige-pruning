"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCopyToClipboard } from "@/components/interior/copy-button";
import { useAsyncAction } from "@/components/interior/loading-button";
import { TextReveal } from "@/components/interior/text-reveal";
import { TactileButton } from "@/components/TactileLink";

const COUNCILS = [
  "Banyule City Council",
  "Nillumbik Shire Council",
  "Manningham City Council",
  "Boroondara City Council",
  "Whitehorse City Council",
  "Darebin City Council",
  "Whittlesea City Council",
  "Yarra Ranges Council",
  "Maroondah City Council",
  "Other Melbourne council",
];

const INTENT_OPTIONS = [
  "Remove a tree",
  "Prune a tree",
  "Build near a tree",
  "Not sure",
];

export default function ReportsBookingForm() {
  const reduced = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [council, setCouncil] = useState("");
  const [intent, setIntent] = useState(INTENT_OPTIONS[0]);
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const phoneCopy = useCopyToClipboard({ timeout: 1800 });

  const submitAction = useAsyncAction({
    action: async () => {
      await new Promise((resolve) => setTimeout(resolve, 650));
      setSubmitted(true);
    },
    resetAfter: 1200,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitAction.run();
  };

  const isPending = submitAction.status === "pending";

  return (
    <section
      id="booking-form"
      className="w-full bg-[var(--reports-blue)] py-20 lg:py-[112px]"
      data-name="Booking form"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
        {/* Left Info */}
        <div className="flex flex-1 flex-col items-start gap-[28px]">
          <div className="flex flex-col items-start gap-[16px]">
            <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-sky)]">
              Book a report
            </p>
            <h2 className="max-w-[480px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--sand-on-dark)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Tell us about the tree." />
            </h2>
            <p className="max-w-[480px] font-dm-sans text-[19px] font-normal leading-[30px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
              A few details and a photo is enough to start. You see the fee
              before you pay, and we book the site visit with you.
            </p>
          </div>

          <button
            type="button"
            onClick={() => phoneCopy.copy("0439 866 225")}
            title="Click to copy phone number"
            className="group flex cursor-pointer items-center gap-[14px] font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-90"
          >
            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[rgba(243,239,228,0.12)] transition-colors group-hover:bg-[rgba(243,239,228,0.18)]">
              <img
                src="/assets/arborist-reports/icon-phone-sky.svg"
                alt=""
                className="h-[20px] w-[20px] shrink-0"
              />
            </div>
            <span>0439 866 225</span>
            <AnimatePresence>
              {phoneCopy.status === "copied" && (
                <motion.span
                  initial={
                    reduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, x: -4 }
                  }
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 520, damping: 34 }}
                  className="rounded-full bg-[var(--reports-sky)]/25 px-2.5 py-0.5 font-dm-sans text-[12px] font-semibold text-[var(--reports-sky)]"
                >
                  Copied
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <div className="flex items-center gap-[14px] font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)]">
            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[rgba(243,239,228,0.12)]">
              <img
                src="/assets/arborist-reports/icon-pin-sky.svg"
                alt=""
                className="h-[20px] w-[20px] shrink-0"
              />
            </div>
            <span>Reports for councils across metropolitan Melbourne</span>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="w-full rounded-[20px] bg-[var(--sand)] p-6 sm:p-[40px] lg:w-[600px] lg:shrink-0">
          {submitted ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <span className="inline-flex rounded-full bg-[var(--reports-mist)] px-3.5 py-1 font-dm-sans text-[13px] font-semibold uppercase tracking-[1.17px] text-[var(--reports-blue)]">
                Report request received
              </span>
              <h3 className="font-outfit text-[30px] font-semibold leading-[36px] tracking-[-0.3px] text-[var(--ink)]">
                Thanks{name ? `, ${name}` : ""}. We&apos;ll confirm your set
                fee shortly.
              </h3>
              <p className="font-dm-sans text-[17px] leading-[28px] text-[var(--slate)]">
                Our consulting arborist is checking planning overlays
                {council ? ` for ${council}` : ""} ({intent.toLowerCase()}) and
                will reply with your confirmed set fee and available inspection
                times.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                  setAddress("");
                  setCouncil("");
                  setIntent(INTENT_OPTIONS[0]);
                  setFileName(null);
                  submitAction.reset();
                }}
                className="mt-2 cursor-pointer rounded-[8px] border-[1.5px] border-[var(--ink)] px-[22px] py-[12px] font-dm-sans text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sand-deep)]"
              >
                Book another report
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-[20px]">
              <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--reports-blue)] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                    Phone
                  </span>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="04"
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--reports-blue)] focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-[8px]">
                <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                  Property address
                </span>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street and suburb"
                  className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--reports-blue)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                  Council
                </span>
                <select
                  required
                  value={council}
                  onChange={(e) => setCouncil(e.target.value)}
                  className={`w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] focus:border-[var(--reports-blue)] focus:outline-none ${
                    council ? "text-[var(--ink)]" : "text-[var(--slate)]"
                  }`}
                >
                  <option value="" disabled>
                    Choose your council
                  </option>
                  {COUNCILS.map((c) => (
                    <option key={c} value={c} className="text-[var(--ink)]">
                      {c}
                    </option>
                  ))}
                </select>
              </label>

              {/* What do you want to do? Pills */}
              <div className="flex flex-col gap-[10px]">
                <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                  What do you want to do?
                </span>
                <div className="flex flex-wrap gap-[8px]">
                  {INTENT_OPTIONS.map((option) => {
                    const active = intent === option;
                    return (
                      <motion.button
                        key={option}
                        type="button"
                        whileTap={reduced ? undefined : { scale: 0.96 }}
                        onClick={() => setIntent(option)}
                        className={`cursor-pointer rounded-full px-[16px] py-[10px] font-dm-sans text-[14px] font-medium leading-[22px] transition-colors ${
                          active
                            ? "bg-[var(--reports-blue)] text-[var(--sand-on-dark)]"
                            : "border border-[var(--line)] bg-[var(--sand-deep)] text-[var(--ink)] hover:border-[var(--reports-blue)]"
                        }`}
                      >
                        {option}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    setFileName(file ? file.name : null);
                  }}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex w-full cursor-pointer items-center gap-[12px] rounded-[8px] border border-dashed border-[var(--reports-blue)] px-[16px] py-[18px] text-left transition-colors hover:bg-[var(--sand-deep)]/60"
                >
                  <img
                    src="/assets/arborist-reports/icon-camera-blue.svg"
                    alt=""
                    className="h-[20px] w-[20px] shrink-0"
                  />
                  <span className="flex-1 font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--reports-blue)]">
                    {fileName
                      ? `Selected: ${fileName}`
                      : "Add a photo of the tree (optional)"}
                  </span>
                </button>
              </div>

              <TactileButton
                type="submit"
                disabled={isPending}
                className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-[8px] bg-[var(--reports-blue)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-95 disabled:cursor-wait disabled:opacity-80"
              >
                {isPending ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-[var(--sand-on-dark)]/30 border-t-[var(--sand-on-dark)]"
                    />
                    <span>Booking your report...</span>
                  </>
                ) : (
                  <>
                    <span>Book a report</span>
                    <img
                      src="/assets/arborist-reports/icon-arrow-light.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                  </>
                )}
              </TactileButton>

              <p className="font-dm-sans text-[14px] font-normal leading-[22px] text-[var(--slate)]">
                You see the set fee before you pay.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
