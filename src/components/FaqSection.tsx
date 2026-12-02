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
    id: "permit",
    question: "Do I need a council permit to remove or prune a tree?",
    answer:
      "It depends on your council, zoning overlays (such as VPO, SLO or ESO), and the species and size of the tree. When we inspect your tree we check the applicable council controls and can prepare an arborist report if a permit is required.",
  },
  {
    id: "cost",
    question: "How much does tree work cost?",
    answer:
      "Pricing depends on tree height, canopy access, proximity to buildings or powerlines, and whether you want stump grinding or mulch left on site. Every quote is written, itemised and provided after a qualified arborist inspects the site.",
  },
  {
    id: "lopping",
    question: "What is the difference between pruning and lopping?",
    answer:
      "Lopping cuts branches back indiscriminately to stubs, which stresses the tree and triggers weakly attached regrowth. Pruning to the Australian Standard (AS 4373) makes targeted cuts at branch collars to maintain long-term structural health and natural form.",
  },
  {
    id: "unsafe",
    question: "Can a tree that looks unsafe be saved?",
    answer:
      "Often, yes. Deadwood removal, selective weight reduction, or dynamic cabling and bracing can significantly reduce risk while preserving a mature tree. We assess the roots, trunk and crown honestly and only recommend removal when necessary.",
  },
  {
    id: "insured",
    question: "Are you insured?",
    answer:
      "Yes. We carry full public liability insurance, WorkCover, and documented SWMS and traffic management systems suitable for residential, school, aged care and local council contracts. Certificates of currency are available on request.",
  },
];

function FaqRow({
  question,
  answer,
  open,
  headerProps,
  panelProps,
}: {
  question: string;
  answer: string;
  open: boolean;
  headerProps: AccordionHeaderProps;
  panelProps: AccordionPanelProps;
}) {
  const reduced = useReducedMotion();
  const { ref, height, ready } = useAutoHeight();

  return (
    <div className="w-full border-b border-[var(--line)]">
      <button
        {...headerProps}
        className="flex w-full cursor-pointer items-center justify-between gap-6 py-[26px] text-left focus:outline-none focus-visible:text-[var(--eucalypt)]"
      >
        <span className="font-dm-sans text-[19px] font-semibold leading-[28px] text-[var(--ink)]">
          {question}
        </span>
        <motion.img
          src="/assets/icon-plus.svg"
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

export default function FaqSection() {
  const { isOpen, headerProps, panelProps } = useAccordion({
    items: FAQ_ITEMS,
    type: "single",
    collapsible: true,
  });

  return (
    <section
      id="faq"
      className="w-full bg-[var(--sand-deep)] py-20 lg:py-[120px]"
      data-name="FAQ"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
        {/* Left Column */}
        <div className="flex w-full flex-col items-start gap-[24px] lg:w-[400px] lg:shrink-0">
          <div className="flex flex-col items-start gap-[16px]">
            <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
              Common questions
            </p>
            <h2 className="font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Before you call." />
            </h2>
          </div>

          <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
            Straight answers to the things people ask us most. Can&apos;t see
            yours? Ask an arborist.
          </p>

          <a
            href="#quote-form"
            className="group inline-flex items-center gap-[8px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--eucalypt)]"
          >
            <span>Ask an arborist</span>
            <img
              src="/assets/icon-arrow-eucalypt.svg"
              alt=""
              className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Right Accordion powered by interior.dev useAccordion + useAutoHeight */}
        <div className="flex w-full flex-1 flex-col border-t border-[var(--line)]">
          {FAQ_ITEMS.map((item) => (
            <FaqRow
              key={item.id}
              question={item.question}
              answer={item.answer}
              open={isOpen(item.id)}
              headerProps={headerProps(item.id)}
              panelProps={panelProps(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
