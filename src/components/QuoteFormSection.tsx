"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCopyToClipboard } from "@/components/interior/copy-button";
import { useAsyncAction } from "@/components/interior/loading-button";
import { TextReveal } from "@/components/interior/text-reveal";
import { TactileButton } from "@/components/TactileLink";

function CopyBadge({ copied }: { copied: boolean }) {
  const reduced = useReducedMotion();
  return (
    <AnimatePresence>
      {copied && (
        <motion.span
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.9, x: -4 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={reduced ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 520, damping: 34 }}
          className="rounded-full bg-[var(--leaf)]/20 px-2.5 py-0.5 font-dm-sans text-[12px] font-semibold text-[var(--leaf)]"
        >
          Copied
        </motion.span>
      )}
    </AnimatePresence>
  );
}

export default function QuoteFormSection() {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [suburb, setSuburb] = useState("");
  const [details, setDetails] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const phoneCopy = useCopyToClipboard({ timeout: 1800 });
  const emailCopy = useCopyToClipboard({ timeout: 1800 });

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
      id="quote-form"
      className="w-full bg-[var(--forest)] py-20 lg:py-[120px]"
      data-name="Quote form"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
        {/* Left Contact Info */}
        <div className="flex flex-1 flex-col items-start gap-[28px]">
          <div className="flex flex-col items-start gap-[16px]">
            <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
              Get in touch
            </p>
            <h2 className="max-w-[480px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--sand-on-dark)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Tell us about your tree." />
            </h2>
          </div>

          <p className="font-dm-sans text-[19px] font-normal leading-[30px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
            A few details and a photo, if you&apos;ve got one, is all we need. A
            qualified arborist will get back to you with advice and a quote.
          </p>

          <div className="flex flex-col items-start gap-[16px] pt-[12px]">
            <button
              type="button"
              onClick={() => phoneCopy.copy("0439 866 225")}
              title="Click to copy phone number"
              className="group flex cursor-pointer items-center gap-[14px] font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-90"
            >
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[rgba(243,239,228,0.1)] transition-colors group-hover:bg-[rgba(243,239,228,0.16)]">
                <img
                  src="/assets/icon-phone-leaf.svg"
                  alt=""
                  className="h-[20px] w-[20px] shrink-0"
                />
              </div>
              <span>0439 866 225</span>
              <CopyBadge copied={phoneCopy.status === "copied"} />
            </button>

            <button
              type="button"
              onClick={() =>
                emailCopy.copy("arborists@prestigepruning.com.au")
              }
              title="Click to copy email address"
              className="group flex cursor-pointer items-center gap-[14px] text-left font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-90"
            >
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[rgba(243,239,228,0.1)] transition-colors group-hover:bg-[rgba(243,239,228,0.16)]">
                <img
                  src="/assets/icon-mail-leaf.svg"
                  alt=""
                  className="h-[20px] w-[20px] shrink-0"
                />
              </div>
              <span className="break-all sm:break-normal">
                arborists@prestigepruning.com.au
              </span>
              <CopyBadge copied={emailCopy.status === "copied"} />
            </button>

            <div className="flex items-center gap-[14px] font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)]">
              <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[rgba(243,239,228,0.1)]">
                <img
                  src="/assets/icon-pin-leaf.svg"
                  alt=""
                  className="h-[20px] w-[20px] shrink-0"
                />
              </div>
              <span>Servicing all of metropolitan Melbourne</span>
            </div>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="w-full rounded-[20px] bg-[var(--sand)] p-6 sm:p-[40px] lg:w-[600px] lg:shrink-0">
          {submitted ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <span className="inline-flex rounded-full bg-[var(--sage)] px-3.5 py-1 font-dm-sans text-[13px] font-semibold uppercase tracking-[1.17px] text-[var(--eucalypt)]">
                Request received
              </span>
              <h3 className="font-outfit text-[30px] font-semibold leading-[36px] tracking-[-0.3px] text-[var(--ink)]">
                Thanks{name ? `, ${name}` : ""}. An arborist will be in touch.
              </h3>
              <p className="font-dm-sans text-[17px] leading-[28px] text-[var(--slate)]">
                We&apos;ve received your enquiry
                {suburb ? ` for ${suburb}` : ""} and will review your details
                shortly. For urgent storm work, call us directly on{" "}
                <a
                  href="tel:0439866225"
                  className="font-medium text-[var(--eucalypt)] underline"
                >
                  0439 866 225
                </a>
                .
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                  setSuburb("");
                  setDetails("");
                  setFileName(null);
                  submitAction.reset();
                }}
                className="mt-2 cursor-pointer rounded-[8px] border-[1.5px] border-[var(--ink)] px-[22px] py-[12px] font-dm-sans text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sand-deep)]"
              >
                Send another enquiry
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
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--eucalypt)] focus:outline-none"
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
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--eucalypt)] focus:outline-none"
                  />
                </label>
              </div>

              <label className="flex flex-col gap-[8px]">
                <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                  Suburb
                </span>
                <input
                  type="text"
                  required
                  value={suburb}
                  onChange={(e) => setSuburb(e.target.value)}
                  placeholder="e.g. Eltham"
                  className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--eucalypt)] focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-[8px]">
                <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                  What&apos;s going on with the tree?
                </span>
                <textarea
                  rows={4}
                  required
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="Tell us what you have noticed or what you need done"
                  className="h-[128px] w-full resize-none rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--eucalypt)] focus:outline-none"
                />
              </label>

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
                  className="flex w-full cursor-pointer items-center justify-center gap-[12px] rounded-[8px] border-[1.5px] border-dashed border-[var(--moss)] px-[16px] py-[18px] transition-colors hover:bg-[var(--sand-deep)]/60"
                >
                  <img
                    src="/assets/icon-camera-eucalypt.svg"
                    alt=""
                    className="h-[20px] w-[20px] shrink-0"
                  />
                  <span className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--eucalypt)]">
                    {fileName
                      ? `Selected: ${fileName}`
                      : "Add a photo of the tree (optional)"}
                  </span>
                </button>
              </div>

              <TactileButton
                type="submit"
                disabled={isPending}
                className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-[8px] bg-[var(--leaf)] px-[26px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--ink)] transition-colors hover:brightness-95 disabled:cursor-wait disabled:opacity-80"
              >
                {isPending ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-[var(--ink)]/30 border-t-[var(--ink)]"
                    />
                    <span>Sending to an arborist...</span>
                  </>
                ) : (
                  <>
                    <span>Send to an arborist</span>
                    <img
                      src="/assets/icon-arrow.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                  </>
                )}
              </TactileButton>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
