"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  useAccordion,
  useAutoHeight,
  type AccordionHeaderProps,
  type AccordionPanelProps,
} from "@/components/interior/accordion";
import { TextReveal } from "@/components/interior/text-reveal";

const DISCLOSE = {
  type: "spring",
  stiffness: 480,
  damping: 40,
  mass: 0.6,
} as const;

const ICON_SPRING = {
  type: "spring",
  stiffness: 700,
  damping: 46,
  mass: 0.5,
} as const;

const SUBURBS = [
  "Eltham",
  "Diamond Creek",
  "Greensborough",
  "Montmorency",
  "Research",
  "All suburbs",
];

const FAQ_ITEMS = [
  {
    id: "price",
    question: "How do you price a job?",
    answer:
      "Send a quick photo along with rough length and height (for hedges) or tree size and your suburb. We reply with a clear, set price for the job — most jobs don't need a site visit.",
  },
  {
    id: "green-waste",
    question: "Do you take the green waste away?",
    answer:
      "Yes. All clippings, branches and green waste are chipped or bagged and removed, and we rake and blow down paths and lawns before we leave.",
  },
  {
    id: "frequency",
    question: "How often should a hedge be trimmed?",
    answer:
      "Most fast-growing hedges like lilly pilly, pittosporum and viburnum look sharpest with 3 to 4 trims a year. Our seasonal round schedules visits automatically around your garden's growth.",
  },
  {
    id: "permit",
    question: "Do I need a permit to prune my tree?",
    answer:
      "Hedges and most small garden trees don't require a council permit, though some Melbourne overlays apply to larger or native trees. We check before we cut and can arrange a report through Prestige Pruning if needed.",
  },
  {
    id: "home",
    question: "Do I need to be home?",
    answer:
      "Not as long as we have clear side-gate access and any pets are safely inside. We text you when we arrive and send photos once the garden is finished.",
  },
  {
    id: "insured",
    question: "Are your people qualified and insured?",
    answer:
      "Every crew is trained to Prestige Pruning's arboricultural standards (AS 4373) and carries full public liability insurance. Certificates of currency are available on request.",
  },
];

function FaqRow({
  question,
  answer,
  open,
  isLast,
  headerProps,
  panelProps,
}: {
  question: string;
  answer: string;
  open: boolean;
  isLast: boolean;
  headerProps: AccordionHeaderProps;
  panelProps: AccordionPanelProps;
}) {
  const reduced = useReducedMotion();
  const { ref, height, ready } = useAutoHeight();

  return (
    <div
      className={`w-full border-t border-[rgba(23,32,26,0.25)] ${
        isLast ? "border-b" : ""
      }`}
    >
      <button
        {...headerProps}
        className="flex w-full cursor-pointer items-center justify-between gap-[24px] py-[26px] text-left focus:outline-none focus-visible:text-[var(--eucalypt)]"
      >
        <span className="flex-1 font-dm-sans text-[19px] font-semibold leading-[28px] text-[var(--ink)]">
          {question}
        </span>
        <motion.img
          src="/assets/home-trees/icon-plus.svg"
          alt=""
          animate={{ rotate: open ? 45 : 0 }}
          transition={reduced ? { duration: 0 } : ICON_SPRING}
          className="h-[22px] w-[22px] shrink-0"
        />
      </button>

      <motion.div
        {...panelProps}
        initial={false}
        animate={{
          height: open ? (ready ? height : "auto") : 0,
          opacity: open ? 1 : 0,
        }}
        transition={reduced ? { duration: 0 } : DISCLOSE}
        className="overflow-hidden"
      >
        <div ref={ref} className="pb-[24px] pr-10">
          <p className="font-dm-sans text-[16px] font-normal leading-[26px] text-[var(--slate)]">
            {answer}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default function HomeTreesFaqSection() {
  const reduced = useReducedMotion();
  const [selectedSuburb, setSelectedSuburb] = useState<string | null>(null);
  const { isOpen, headerProps, panelProps } = useAccordion({
    items: FAQ_ITEMS,
    type: "single",
    collapsible: true,
  });

  return (
    <section
      id="faq"
      className="w-full bg-[var(--sand-deep)] py-20 lg:py-[112px]"
      data-name="FAQ"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
        {/* Left Column */}
        <div className="flex w-full flex-col items-start gap-[24px] lg:w-[400px] lg:shrink-0">
          <div className="flex flex-col items-start gap-[16px]">
            <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
              Questions
            </p>
            <h2 className="font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Before you send the photo." />
            </h2>
          </div>

          <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
            Quick answers to what people ask us most.
          </p>

          <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
            Where we work
          </p>

          <div className="flex w-full flex-wrap items-start gap-[8px]">
            {SUBURBS.map((suburb) => {
              const active = selectedSuburb === suburb;
              return (
                <motion.button
                  key={suburb}
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.96 }}
                  onClick={() =>
                    setSelectedSuburb((prev) =>
                      prev === suburb ? null : suburb
                    )
                  }
                  className={`cursor-pointer rounded-full border px-[16px] py-[10px] font-dm-sans text-[14px] font-medium leading-[22px] transition-colors ${
                    active
                      ? "border-[var(--eucalypt)] bg-[var(--eucalypt)] text-[var(--sand-on-dark)]"
                      : "border-[var(--line)] bg-[var(--sand)] text-[var(--ink)] hover:border-[var(--eucalypt)]"
                  }`}
                >
                  {suburb}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Accordion */}
        <div className="flex w-full flex-1 flex-col">
          {FAQ_ITEMS.map((item, idx) => (
            <FaqRow
              key={item.id}
              question={item.question}
              answer={item.answer}
              open={isOpen(item.id)}
              isLast={idx === FAQ_ITEMS.length - 1}
              headerProps={headerProps(item.id)}
              panelProps={panelProps(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
