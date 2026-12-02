"use client";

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

const FAQ_ITEMS = [
  {
    id: "permit-own-land",
    question: "Do I need a permit to remove a tree on my own land?",
    answer:
      "In most Melbourne councils, yes — if the tree exceeds a trunk circumference or height threshold, is a native species, or sits under a Vegetation Protection Overlay (VPO), Significant Landscape Overlay (SLO) or Environmental Significance Overlay (ESO). We check your exact address and planning controls before writing the report.",
  },
  {
    id: "guarantee",
    question: "Does a report guarantee approval?",
    answer:
      "No arborist can guarantee a council decision, and you should be wary of anyone who promises one. What our report guarantees is an independent, evidence-based assessment written in the format council planners expect — plus clear alternatives if removal is unlikely to pass.",
  },
  {
    id: "council-accept",
    question: "Will my council accept your report?",
    answer:
      "Yes. All reports are prepared by an AQF Level 5 consulting arborist in accordance with AS 4970 (Protection of Trees on Development Sites) and Victorian council permit requirements across Banyule, Nillumbik, Manningham, Boroondara, Whitehorse and greater Melbourne.",
  },
  {
    id: "turnaround",
    question: "How long does a report take?",
    answer:
      "Site visits are usually booked within 3 to 5 business days, and your finished PDF report is delivered within 3 business days after the inspection. Urgent storm or hazard assessments can be prioritised.",
  },
  {
    id: "lodge",
    question: "Can you lodge the application for me?",
    answer:
      "Most homeowners lodge directly through their council's online portal using our ready-to-submit report and plain-English summary. If you prefer, we can guide you step-by-step through the lodgement or coordinate directly with your architect or planner.",
  },
  {
    id: "says-no",
    question: "What if council says no?",
    answer:
      "Before you lodge, we tell you honestly what is likely to be approved. If council refuses full removal, we outline practical pruning, weight reduction or risk-mitigation options that council is far more likely to approve.",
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
        className="flex w-full cursor-pointer items-center justify-between gap-[24px] py-[26px] text-left focus:outline-none focus-visible:text-[var(--reports-blue)]"
      >
        <span className="flex-1 font-dm-sans text-[19px] font-semibold leading-[28px] text-[var(--ink)]">
          {question}
        </span>
        <motion.img
          src="/assets/arborist-reports/icon-plus.svg"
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

export default function ReportsFaqSection() {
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
            <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-blue)]">
              Questions
            </p>
            <h2 className="font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Before you book." />
            </h2>
          </div>

          <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
            Short answers to what people ask us most. If yours is not here, call
            and ask an arborist.
          </p>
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
