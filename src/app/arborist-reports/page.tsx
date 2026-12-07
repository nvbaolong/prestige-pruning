import type { Metadata } from "next";
import ReportsHeader from "@/components/arborist-reports/ReportsHeader";
import ReportsFaqSection from "@/components/arborist-reports/ReportsFaqSection";
import NewsSection from "@/components/NewsSection";
import ReportsBookingForm from "@/components/arborist-reports/ReportsBookingForm";
import FloatingCallButton from "@/components/FloatingCallButton";
import LightboxImage from "@/components/LightboxImage";
import { TactileLink } from "@/components/TactileLink";
import { TextReveal } from "@/components/interior/text-reveal";

export const metadata: Metadata = {
  title:
    "Prestige Arborist Reports — Tree Reports for Council Permits | Melbourne",
  description:
    "Most councils will not approve pruning or removing a protected tree without an arborist report. We inspect the tree, write the report and charge a set fee.",
};

const HERO_CHECKS = [
  "Set fee, agreed up front",
  "Qualified consulting arborist",
  "Ready to lodge",
];

const PROOF_ITEMS = [
  "Set fees, no hourly billing",
  "Qualified consulting arborist",
  "Written to your council's requirements",
  "Part of the Prestige group",
];

const SCENARIOS = [
  {
    icon: "/assets/arborist-reports/icon-tree.svg",
    title: "Removing a tree",
    description:
      "Trees over a certain size, or covered by a planning overlay, usually need a permit before they can come down.",
  },
  {
    icon: "/assets/arborist-reports/icon-scissors.svg",
    title: "Pruning a protected tree",
    description:
      "Even a hard prune can need approval. A report sets out what is safe and what council will accept.",
  },
  {
    icon: "/assets/arborist-reports/icon-home.svg",
    title: "Building near a tree",
    description:
      "Extensions, pools and driveways near trees often need an impact assessment with the planning application.",
  },
  {
    icon: "/assets/arborist-reports/icon-alert.svg",
    title: "A tree that worries you",
    description:
      "Cracks, a lean or dropped limbs. A written risk assessment tells you, your neighbour or your insurer where things stand.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Book online",
    description:
      "Tell us the address, the tree and what you want to do. You see the fee before you pay.",
  },
  {
    num: "02",
    title: "We inspect",
    description:
      "A qualified arborist visits, measures and photographs the tree and checks the council rules that apply.",
  },
  {
    num: "03",
    title: "You get the report",
    description:
      "A written report in the format your council asks for, with a plain summary of what is likely to be approved.",
  },
  {
    num: "04",
    title: "Council decides",
    description:
      "You lodge the application, or we guide you through it. If the answer is yes, we can introduce a crew for the work.",
  },
];

const REPORT_CONTENTS = [
  "Species, size, age and health of each tree",
  "Structure and risk assessment",
  "Photos and a location plan",
  "The planning controls that apply to your property",
  "A clear recommendation, with reasons",
  "Other options if removal is unlikely to be approved",
];

const FOOTER_REPORTS = [
  { label: "Single tree report", href: "#fees" },
  { label: "Multiple trees", href: "#fees" },
  { label: "Building and development", href: "#fees" },
  { label: "Risk assessments", href: "#do-i-need-a-report" },
];

const FOOTER_GROUP = [
  { label: "Prestige Pruning", href: "/" },
  { label: "Prestige Home Trees", href: "/home-trees" },
  { label: "About the group", href: "/#habitat" },
];

export default function ArboristReportsPage() {
  return (
    <div id="top" className="flex min-h-screen w-full flex-col bg-[var(--sand)]">
      {/* 1. Header (non-sticky, no phone/call) */}
      <ReportsHeader />

      <main className="flex w-full flex-1 flex-col">
        {/* 2. Hero */}
        <section
          className="relative flex min-h-[600px] w-full items-center overflow-hidden lg:h-[680px]"
          data-name="Hero"
        >
          <img
            src="/assets/arborist-reports/photo-hero.png"
            alt="Consulting arborist inspecting a mature tree with a homeowner"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[rgba(13,28,20,0.94)] via-[rgba(13,28,20,0.72)] via-[48%] to-[rgba(13,28,20,0.05)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start px-6 py-20 sm:px-10 lg:px-[120px] lg:py-0">
            <div className="flex max-w-[720px] flex-col items-start gap-[26px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-sky)] whitespace-pre-wrap">
                {`Arborist reports  ·  Melbourne councils`}
              </p>

              <h1 className="font-outfit text-[48px] font-semibold leading-[54px] tracking-[-1.2px] text-[var(--sand-on-dark)] sm:text-[62px] sm:leading-[68px] lg:text-[72px] lg:leading-[78px] lg:tracking-[-1.44px]">
                <span className="block">
                  <TextReveal text="Want that tree gone?" startOnView={false} />
                </span>
                <span className="block font-light">
                  <TextReveal
                    text="Start with the report."
                    startOnView={false}
                  />
                </span>
              </h1>

              <p className="max-w-[620px] font-dm-sans text-[18px] font-normal leading-[29px] text-[rgba(243,239,228,0.88)] sm:text-[21px] sm:leading-[33px]">
                Most councils will not approve pruning or removing a protected
                tree without an arborist report. We inspect the tree, write the
                report and charge a set fee.
              </p>

              <div className="flex flex-wrap items-center gap-[16px] pt-[6px]">
                <TactileLink
                  href="#booking-form"
                  className="inline-flex shrink-0 items-center gap-[10px] rounded-[8px] bg-[var(--reports-sky)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)] transition-colors hover:brightness-95"
                >
                  <span className="whitespace-nowrap">Book a report</span>
                  <img
                    src="/assets/arborist-reports/icon-arrow-dark.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
                <TactileLink
                  href="#do-i-need-a-report"
                  className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-[var(--sand-on-dark)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-colors hover:bg-white/10"
                >
                  <span className="whitespace-nowrap">Do I need a report?</span>
                </TactileLink>
              </div>

              <div className="flex flex-wrap items-center gap-x-[24px] gap-y-3 pt-[4px]">
                {HERO_CHECKS.map((label) => (
                  <div
                    key={label}
                    className="flex shrink-0 items-center gap-[8px]"
                  >
                    <img
                      src="/assets/arborist-reports/icon-check-sky.svg"
                      alt=""
                      className="h-[16px] w-[16px] shrink-0"
                    />
                    <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--sand-on-dark)] whitespace-nowrap">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 3. Proof strip */}
        <section
          className="w-full bg-[var(--reports-blue)]"
          aria-label="Key assurances"
          data-name="Proof strip"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-[26px] sm:px-10 lg:px-[120px]">
            {PROOF_ITEMS.map((label) => (
              <div
                key={label}
                className="flex shrink-0 items-center gap-[10px]"
              >
                <img
                  src="/assets/arborist-reports/icon-check-sky-lg.svg"
                  alt=""
                  className="h-[18px] w-[18px] shrink-0"
                />
                <p className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)] whitespace-nowrap">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Do I need a report? */}
        <section
          id="do-i-need-a-report"
          className="w-full bg-[var(--sand)] py-20 lg:py-[112px]"
          data-name="Do I need a report"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-blue)]">
                Do I need a report?
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="If council has a say over the tree, you probably do." />
              </h2>
              <p className="max-w-[780px] font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                Permit rules change from council to council and street to
                street. These are the four situations we see most.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
              {SCENARIOS.map((item) => (
                <article
                  key={item.title}
                  className="flex flex-col items-start gap-[14px] rounded-[20px] border border-[rgba(23,32,26,0.22)] p-[28px]"
                >
                  <div className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[var(--reports-mist)]">
                    <img
                      src={item.icon}
                      alt=""
                      className="h-[24px] w-[24px] shrink-0"
                    />
                  </div>
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>

            <a
              href="#booking-form"
              className="group inline-flex items-center gap-[8px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--reports-blue)]"
            >
              <span>Not sure? Ask us before you book</span>
              <img
                src="/assets/arborist-reports/icon-arrow-blue.svg"
                alt=""
                className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        </section>

        {/* 5. How it works */}
        <section
          id="how-it-works"
          className="w-full bg-[var(--reports-mist)] py-20 lg:py-[112px]"
          data-name="How it works"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-blue)]">
                How it works
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="From booking to a council decision." />
              </h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-[36px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[40px]">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col items-start gap-[12px] border-t border-[var(--ink)] pt-[24px]"
                >
                  <span className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--reports-blue)]">
                    {step.num}
                  </span>
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Fees */}
        <section
          id="fees"
          className="w-full bg-[var(--sand)] py-20 lg:py-[112px]"
          data-name="Fees"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-blue)]">
                Fees
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="Set fees. No hourly billing." />
              </h2>
              <p className="max-w-[780px] font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                You know the cost before we visit, and it does not change with
                the finding.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 items-stretch gap-[24px] lg:grid-cols-3">
              {/* Plan 1: Single tree report */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[rgba(23,32,26,0.22)] px-[32px] py-[36px]">
                <div className="flex flex-col items-start gap-[20px] pb-[28px]">
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                    Single tree report
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                    One tree, one permit application.
                  </p>
                  <div className="flex items-end gap-[10px]">
                    <p className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--ink)]">
                      $380
                    </p>
                    <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--slate)]">
                      set fee
                    </p>
                  </div>
                  <ul className="flex w-full flex-col gap-[12px]">
                    {[
                      "Site visit by a qualified arborist",
                      "Written report, ready to lodge",
                      "Photos and tree data",
                      "Plain summary of what is likely to be approved",
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-[12px]"
                      >
                        <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--sage)]">
                          <img
                            src="/assets/arborist-reports/icon-check-eucalypt.svg"
                            alt=""
                            className="h-[14px] w-[14px] shrink-0"
                          />
                        </div>
                        <span className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <TactileLink
                  href="#booking-form"
                  className="inline-flex w-full items-center justify-center gap-[10px] rounded-[8px] bg-[var(--reports-blue)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-95"
                >
                  <span>Book this report</span>
                  <img
                    src="/assets/arborist-reports/icon-arrow-light.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
              </div>

              {/* Plan 2: Multiple trees (Featured reports-blue card) */}
              <div className="flex flex-col justify-between rounded-[20px] bg-[var(--reports-blue)] px-[32px] py-[36px]">
                <div className="flex flex-col items-start gap-[20px] pb-[28px]">
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--sand-on-dark)]">
                    Multiple trees
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.85)]">
                    Two to five trees on one property.
                  </p>
                  <div className="flex items-end gap-[10px]">
                    <p className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--reports-sky)]">
                      $620
                    </p>
                    <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--sand-on-dark)]">
                      set fee
                    </p>
                  </div>
                  <ul className="flex w-full flex-col gap-[12px]">
                    {[
                      "Everything in the single tree report",
                      "One visit covers every tree",
                      "Tree location plan",
                      "Each tree assessed and recommended separately",
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-[12px]"
                      >
                        <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--sand-on-dark)]">
                          <img
                            src="/assets/arborist-reports/icon-check-blue-sm.svg"
                            alt=""
                            className="h-[14px] w-[14px] shrink-0"
                          />
                        </div>
                        <span className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--sand-on-dark)]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <TactileLink
                  href="#booking-form"
                  className="inline-flex w-full items-center justify-center gap-[10px] rounded-[8px] bg-[var(--reports-sky)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)] transition-colors hover:brightness-95"
                >
                  <span>Book this report</span>
                  <img
                    src="/assets/arborist-reports/icon-arrow-dark.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
              </div>

              {/* Plan 3: Building and development */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[rgba(23,32,26,0.22)] px-[32px] py-[36px]">
                <div className="flex flex-col items-start gap-[20px] pb-[28px]">
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                    Building and development
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                    For extensions, pools, subdivisions and new homes.
                  </p>
                  <div className="flex items-end">
                    <p className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--ink)]">
                      Quoted
                    </p>
                  </div>
                  <ul className="flex w-full flex-col gap-[12px]">
                    {[
                      "Impact assessment: how the build affects each tree",
                      "Tree protection plan for the site",
                      "Advice for your designer or builder",
                      "Follow-up visits where council asks for them",
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-[12px]"
                      >
                        <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--sage)]">
                          <img
                            src="/assets/arborist-reports/icon-check-eucalypt.svg"
                            alt=""
                            className="h-[14px] w-[14px] shrink-0"
                          />
                        </div>
                        <span className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <TactileLink
                  href="#booking-form"
                  className="inline-flex w-full items-center justify-center gap-[10px] rounded-[8px] bg-[var(--reports-blue)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-95"
                >
                  <span>Request a quote</span>
                  <img
                    src="/assets/arborist-reports/icon-arrow-light.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
              </div>
            </div>

            <p className="font-dm-sans text-[14px] font-normal leading-[22px] text-[var(--slate)]">
              Council application fees are separate and paid directly to
              council.
            </p>
          </div>
        </section>

        {/* 7. What is in the report */}
        <section
          className="w-full bg-[var(--sand-deep)] py-20 lg:py-[112px]"
          data-name="What is in the report"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
            <LightboxImage
              src="/assets/arborist-reports/photo-reports-document.png"
              alt="Printed arborist report open on a wooden desk beside a tablet"
              caption="Council-ready arborist report with photos, tree data and location plan"
              containerClassName="h-[340px] w-full rounded-[20px] sm:h-[460px] lg:w-[540px] lg:shrink-0"
              imgClassName="h-full w-full rounded-[20px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />

            <div className="flex flex-1 flex-col items-start gap-[28px]">
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-blue)]">
                  What you get
                </p>
                <h2 className="max-w-[560px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="A report council can act on." />
                </h2>
              </div>

              <ul className="flex w-full flex-col gap-[14px]">
                {REPORT_CONTENTS.map((point) => (
                  <li key={point} className="flex items-start gap-[12px]">
                    <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--reports-mist)]">
                      <img
                        src="/assets/arborist-reports/icon-check-blue.svg"
                        alt=""
                        className="h-[14px] w-[14px] shrink-0"
                      />
                    </div>
                    <span className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--ink)]">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 8. Straight answers */}
        <section
          className="w-full bg-[var(--forest)] py-20 lg:py-[112px]"
          data-name="Straight answers"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[48px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
            <div className="flex flex-1 flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-sky)]">
                Straight answers
              </p>
              <h2 className="max-w-[560px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--sand-on-dark)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="We write what we find." />
              </h2>
              <p className="max-w-[560px] font-dm-sans text-[19px] font-normal leading-[30px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
                You are paying for an honest assessment, and so is council. If
                the tree is healthy and protected, we will tell you before you
                lodge, along with what is more likely to be approved: a
                reduction, a crown lift or staged work.
              </p>
            </div>

            <div className="flex w-full flex-col items-start gap-[14px] rounded-[20px] border border-[rgba(243,239,228,0.16)] bg-[rgba(243,239,228,0.06)] p-[32px] sm:p-[36px] lg:w-[520px] lg:shrink-0">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--reports-sky)]">
                Our link to Prestige Pruning
              </p>
              <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.86)]">
                Prestige Arborist Reports is part of the Prestige group, which
                also owns Prestige Pruning. The fee for your report is the same
                whoever does the work, and our findings never depend on it. You
                are free to use any contractor.
              </p>
            </div>
          </div>
        </section>

        {/* 9. After approval — Handoff card */}
        <section
          className="w-full bg-[var(--sand)] py-20 lg:py-[112px]"
          data-name="After approval"
        >
          <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col overflow-hidden rounded-[24px] bg-[var(--sage)] lg:flex-row lg:items-center">
              <div className="flex flex-1 flex-col items-start gap-[24px] p-8 sm:p-[56px]">
                <div className="flex items-center gap-[9.68px]">
                  <img
                    src="/assets/arborist-reports/logo-pruning.svg"
                    alt="Prestige Pruning"
                    className="h-[44px] w-[55px] shrink-0"
                  />
                  <div className="flex flex-col items-start gap-[2.64px] whitespace-nowrap">
                    <p className="font-outfit text-[15.707px] leading-none tracking-[0.4712px] text-[var(--ink)]">
                      <span className="font-bold">PRESTIGE </span>
                      <span className="font-light">PRUNING</span>
                    </p>
                    <p className="font-dm-sans text-[6.6px] font-semibold uppercase leading-none tracking-[1.188px] text-[var(--eucalypt)]">
                      Tree management
                    </p>
                  </div>
                </div>

                <h2 className="font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="Approved? Meet the crew." />
                </h2>

                <p className="font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                  When council says yes, our sister company Prestige Pruning can
                  quote the work: qualified arborists, their own cranes and
                  chippers, and pruning to the Australian Standard.
                </p>

                <div className="flex flex-col items-start gap-[16px]">
                  <TactileLink
                    href="/"
                    className="inline-flex shrink-0 items-center gap-[10px] rounded-[8px] bg-[var(--leaf)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)] transition-colors hover:brightness-95"
                  >
                    <span className="whitespace-nowrap">
                      Introduce me to Prestige Pruning
                    </span>
                    <img
                      src="/assets/arborist-reports/icon-arrow-dark.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0"
                    />
                  </TactileLink>

                  <a
                    href="/home-trees"
                    className="font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--eucalypt)] underline-offset-4 hover:underline"
                  >
                    Hedge or small tree? Try Prestige Home Trees
                  </a>
                </div>
              </div>

              <LightboxImage
                src="/assets/arborist-reports/photo-pruning-crew.png"
                alt="Prestige Pruning arborists carrying out a crane-assisted removal"
                caption="Prestige Pruning — qualified crews with their own cranes and chippers"
                containerClassName="h-[320px] w-full sm:h-[420px] lg:h-[460px] lg:w-[480px] lg:shrink-0"
                imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          </div>
        </section>

        {/* 10. FAQ */}
        <ReportsFaqSection />

        {/* 11. Permit & Report Guides (SEO & GEO) */}
        <NewsSection brand="arborist-reports" />

        {/* 12. Booking Form */}
        <ReportsBookingForm />
      </main>

      {/* 12. Footer */}
      <footer
        className="w-full bg-[var(--ink)] pb-[40px] pt-[88px]"
        data-name="Footer"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
          <div className="grid w-full grid-cols-1 gap-12 sm:grid-cols-2 lg:flex lg:items-start lg:gap-[64px]">
            {/* Brand column */}
            <div className="flex w-full flex-col items-start gap-[20px] lg:w-[400px] lg:shrink-0">
              <a
                href="#top"
                className="flex shrink-0 items-center gap-[9.68px]"
                aria-label="Prestige Arborist Reports Home"
              >
                <img
                  src="/assets/arborist-reports/logo-mark-reverse.svg"
                  alt="Prestige Arborist Reports logo"
                  className="h-[44px] w-[61.952px] shrink-0"
                />
                <div className="flex shrink-0 flex-col items-start gap-[2.64px] whitespace-nowrap">
                  <p className="font-outfit text-[15.707px] leading-none tracking-[0.4712px] text-[var(--sand-on-dark)]">
                    <span className="font-bold">PRESTIGE </span>
                    <span className="font-light">ARBORIST REPORTS</span>
                  </p>
                  <p className="font-dm-sans text-[6.6px] font-semibold uppercase leading-none tracking-[1.188px] text-[var(--reports-sky)]">
                    Tree reports for council permits
                  </p>
                </div>
              </a>
              <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)]">
                Arborist reports for council permits, building work and peace of
                mind. Set fees, qualified arborists, straight answers.
              </p>
            </div>

            {/* Reports */}
            <div className="flex flex-1 flex-col items-start gap-[14px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Reports
              </p>
              {FOOTER_REPORTS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)] transition-colors hover:text-[var(--sand-on-dark)]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Prestige group */}
            <div className="flex flex-1 flex-col items-start gap-[14px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Prestige group
              </p>
              {FOOTER_GROUP.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)] transition-colors hover:text-[var(--sand-on-dark)]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* Contact */}
            <div className="flex flex-1 flex-col items-start gap-[14px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Contact
              </p>
              <a
                href="tel:0439866225"
                className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)] transition-colors hover:text-[var(--sand-on-dark)]"
              >
                0439 866 225
              </a>
              <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)]">
                Servicing all of metropolitan Melbourne
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col items-start justify-between gap-4 border-t border-[rgba(243,239,228,0.16)] pt-[28px] font-dm-sans text-[14px] font-normal leading-[22px] text-[rgba(243,239,228,0.66)] sm:flex-row sm:items-center">
            <p>© 2026 Prestige Arborist Reports. Part of the Prestige group.</p>
            <p className="whitespace-pre-wrap">
              {`Independent findings  ·  Set fees  ·  Qualified arborists`}
            </p>
          </div>
        </div>
      </footer>

      {/* 13. Sticky Floating Call CTA matching --reports-blue primary button */}
      <FloatingCallButton variant="reports" />
    </div>
  );
}
