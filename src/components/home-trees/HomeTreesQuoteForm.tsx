"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCopyToClipboard } from "@/components/interior/copy-button";
import { useAsyncAction } from "@/components/interior/loading-button";
import { TextReveal } from "@/components/interior/text-reveal";
import { TactileButton } from "@/components/TactileLink";

export default function HomeTreesQuoteForm() {
  const reduced = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [suburb, setSuburb] = useState("");
  const [length, setLength] = useState("");
  const [height, setHeight] = useState("");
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
      id="quote-form"
      className="w-full bg-[var(--forest)] py-20 lg:py-[112px]"
      data-name="Quote form"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
        {/* Left Info */}
        <div className="flex flex-1 flex-col items-start gap-[28px]">
          <div className="flex flex-col items-start gap-[16px]">
            <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--hedges-sun)]">
              Get a price
            </p>
            <h2 className="max-w-[480px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--sand-on-dark)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Show us the job." />
            </h2>
            <p className="max-w-[480px] font-dm-sans text-[19px] font-normal leading-[30px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
              A photo and rough sizes is all we need. We reply with a set price
              for the job.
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
                src="/assets/home-trees/icon-phone-sun.svg"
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
                  className="rounded-full bg-[var(--hedges-sun)]/20 px-2.5 py-0.5 font-dm-sans text-[12px] font-semibold text-[var(--hedges-sun)]"
                >
                  Copied
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <div className="flex items-center gap-[14px] font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)]">
            <div className="flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full bg-[rgba(243,239,228,0.12)]">
              <img
                src="/assets/home-trees/icon-pin-sun.svg"
                alt=""
                className="h-[20px] w-[20px] shrink-0"
              />
            </div>
            <span>Working across metropolitan Melbourne</span>
          </div>
        </div>

        {/* Right Form Card */}
        <div className="w-full rounded-[20px] bg-[var(--sand)] p-6 sm:p-[40px] lg:w-[600px] lg:shrink-0">
          {submitted ? (
            <div className="flex flex-col items-start gap-4 py-8">
              <span className="inline-flex rounded-full bg-[var(--sage)] px-3.5 py-1 font-dm-sans text-[13px] font-semibold uppercase tracking-[1.17px] text-[var(--eucalypt)]">
                Price request sent
              </span>
              <h3 className="font-outfit text-[30px] font-semibold leading-[36px] tracking-[-0.3px] text-[var(--ink)]">
                Thanks{name ? `, ${name}` : ""}. We&apos;ll send your set price
                shortly.
              </h3>
              <p className="font-dm-sans text-[17px] leading-[28px] text-[var(--slate)]">
                Our team is reviewing your details
                {suburb ? ` in ${suburb}` : ""}. Need to chat sooner? Call{" "}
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
                  setLength("");
                  setHeight("");
                  setFileName(null);
                  submitAction.reset();
                }}
                className="mt-2 cursor-pointer rounded-[8px] border-[1.5px] border-[var(--ink)] px-[22px] py-[12px] font-dm-sans text-[15px] font-semibold text-[var(--ink)] transition-colors hover:bg-[var(--sand-deep)]"
              >
                Send another job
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

              <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                    Length, for hedges
                  </span>
                  <input
                    type="text"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                    placeholder="Metres, roughly"
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--eucalypt)] focus:outline-none"
                  />
                </label>

                <label className="flex flex-col gap-[8px]">
                  <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
                    Height
                  </span>
                  <input
                    type="text"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    placeholder="Metres, roughly"
                    className="w-full rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] px-[16px] py-[14px] font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)] placeholder:text-[var(--slate)] focus:border-[var(--eucalypt)] focus:outline-none"
                  />
                </label>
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
                  className="flex w-full cursor-pointer items-center gap-[12px] rounded-[8px] border border-dashed border-[var(--eucalypt)] px-[16px] py-[18px] text-left transition-colors hover:bg-[var(--sand-deep)]/60"
                >
                  <img
                    src="/assets/home-trees/icon-camera-eucalypt.svg"
                    alt=""
                    className="h-[20px] w-[20px] shrink-0"
                  />
                  <span className="flex-1 font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--eucalypt)]">
                    {fileName
                      ? `Selected: ${fileName}`
                      : "Add a photo of the hedge or tree"}
                  </span>
                </button>
              </div>

              <TactileButton
                type="submit"
                disabled={isPending}
                className="flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-[8px] bg-[var(--hedges-sun)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)] transition-colors hover:brightness-95 disabled:cursor-wait disabled:opacity-80"
              >
                {isPending ? (
                  <>
                    <span
                      aria-hidden="true"
                      className="h-[18px] w-[18px] animate-spin rounded-full border-2 border-[var(--forest)]/30 border-t-[var(--forest)]"
                    />
                    <span>Sending for a price...</span>
                  </>
                ) : (
                  <>
                    <span>Send for a price</span>
                    <img
                      src="/assets/home-trees/icon-arrow-dark.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                  </>
                )}
              </TactileButton>

              <p className="font-dm-sans text-[14px] font-normal leading-[22px] text-[var(--slate)]">
                Most jobs are priced without a visit.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
