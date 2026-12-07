import type { Metadata } from "next";
import HomeTreesHeader from "@/components/home-trees/HomeTreesHeader";
import BeforeAfterSlider from "@/components/home-trees/BeforeAfterSlider";
import HomeTreesFaqSection from "@/components/home-trees/HomeTreesFaqSection";
import NewsSection from "@/components/NewsSection";
import HomeTreesQuoteForm from "@/components/home-trees/HomeTreesQuoteForm";
import FloatingCallButton from "@/components/FloatingCallButton";
import LightboxImage from "@/components/LightboxImage";
import { TactileLink } from "@/components/TactileLink";
import { TextReveal } from "@/components/interior/text-reveal";

export const metadata: Metadata = {
  title:
    "Prestige Home Trees — Pruning, Hedges and Small Tree Work | Melbourne",
  description:
    "Qualified arborists for the small jobs at home. Send a photo, get a set price, and we prune, trim and take the green waste away.",
};

const HERO_CHECKS = [
  "Set prices",
  "Qualified arborists",
  "Green waste taken away",
];

const PROOF_ITEMS = [
  "Set prices from a photo",
  "Qualified arborists on every job",
  "Green waste taken away",
  "Part of the Prestige Pruning group",
];

const SERVICES = [
  {
    image: "/assets/home-trees/photo-hedges-trim.png",
    title: "Hedges and screens",
    description:
      "Trimmed, shaped or brought back down to size. Top, sides and a tidy edge in one visit.",
    linkLabel: "Price my hedge",
    href: "#quote-form",
  },
  {
    image: "/assets/home-trees/photo-hedges-shape.png",
    title: "Small trees and pruning",
    description:
      "Formative pruning, deadwood, clearance from roofs and fences, and small removals. Cut to the pruning standard.",
    linkLabel: "Price my tree",
    href: "#quote-form",
  },
  {
    image: "/assets/home-trees/photo-hedges-maintain.png",
    title: "Regular rounds",
    description:
      "We come back on a schedule that suits the garden, so it never gets out of hand.",
    linkLabel: "See plans",
    href: "#plans",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    num: "01",
    title: "Send a photo",
    description:
      "Snap the hedge or tree, tell us roughly how long and how tall it is, and where you are.",
  },
  {
    num: "02",
    title: "Get a set price",
    description:
      "We reply with a price for the job. Most jobs need no site visit.",
  },
  {
    num: "03",
    title: "We prune and tidy",
    description:
      "Two qualified people and a clean finish. Green waste chipped or bagged and taken away.",
  },
  {
    num: "04",
    title: "Set and forget",
    description: "Put it on a round and we come back before it needs it.",
  },
];

const WHAT_YOU_GET = [
  "Steady local jobs, booked for you",
  "We handle quotes, bookings and payment",
  "You keep 80% of every job",
  "Training and standards from qualified arborists",
];

const WHAT_WE_ASK = [
  "Public liability insurance",
  "Your own vehicle and tools",
  "An ABN",
  "A trial job, reviewed by our team",
];

const REVIEWS = [
  {
    text: "Sent two photos of our 18-metre lilly pilly hedge on Tuesday morning, had a set price back by lunchtime, and by Thursday afternoon it looked like a bowling green. Not a single leaf left on the driveway.",
    author: "Emma & Tom Wright",
    source: "Montmorency · Google review",
  },
  {
    text: "We're on the seasonal round now after our first visit. They text ahead, let themselves in through the side gate and keep our pittosporum screen and citrus trees looking sharp all year.",
    author: "Greg Halvorsen",
    source: "Eltham · Google review",
  },
  {
    text: "Finally found someone who actually knows how to prune fruit trees and ornamental pears instead of hacking them flat. Fair set price and all green waste gone in one trip.",
    author: "Natalie Russo",
    source: "Research · Google review",
  },
];

const FOOTER_SERVICES = [
  { label: "Hedges and screens", href: "#services" },
  { label: "Small trees and pruning", href: "#services" },
  { label: "Regular rounds", href: "#plans" },
  { label: "Body corporate and commercial", href: "#plans" },
];

const FOOTER_GROUP = [
  { label: "Prestige Pruning", href: "/" },
  { label: "Prestige Arborist Reports", href: "/arborist-reports" },
  { label: "Join the network", href: "#join-network" },
];

export default function HomeTreesPage() {
  return (
    <div id="top" className="flex min-h-screen w-full flex-col bg-[var(--sand)]">
      {/* 1. Header (non-sticky, no phone/call) */}
      <HomeTreesHeader />

      <main className="flex w-full flex-1 flex-col">
        {/* 2. Hero */}
        <section
          className="relative flex min-h-[600px] w-full items-center overflow-hidden lg:h-[680px]"
          data-name="Hero"
        >
          <img
            src="/assets/home-trees/photo-hero.png"
            alt="Arborist trimming a tall residential hedge in Melbourne"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[rgba(13,28,20,0.94)] via-[rgba(13,28,20,0.72)] via-[48%] to-[rgba(13,28,20,0.05)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start px-6 py-20 sm:px-10 lg:px-[120px] lg:py-0">
            <div className="flex max-w-[720px] flex-col items-start gap-[26px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--hedges-sun)] whitespace-pre-wrap">
                {`Hedges, pruning and small trees  ·  Melbourne`}
              </p>

              <h1 className="font-outfit text-[48px] font-semibold leading-[54px] tracking-[-1.2px] text-[var(--sand-on-dark)] sm:text-[62px] sm:leading-[68px] lg:text-[72px] lg:leading-[78px] lg:tracking-[-1.44px]">
                <span className="block">
                  <TextReveal text="Small trees." startOnView={false} />
                </span>
                <span className="block">
                  <TextReveal text="Sharp hedges." startOnView={false} />
                </span>
                <span className="block font-light">
                  <TextReveal text="Sorted fast." startOnView={false} />
                </span>
              </h1>

              <p className="max-w-[620px] font-dm-sans text-[18px] font-normal leading-[29px] text-[rgba(243,239,228,0.88)] sm:text-[21px] sm:leading-[33px]">
                Qualified arborists for the small jobs at home. Send a photo,
                get a set price, and we prune, trim and take the green waste
                away.
              </p>

              <div className="flex flex-wrap items-center gap-[16px] pt-[6px]">
                <TactileLink
                  href="#quote-form"
                  className="inline-flex shrink-0 items-center gap-[10px] rounded-[8px] bg-[var(--hedges-sun)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)] transition-colors hover:brightness-95"
                >
                  <span className="whitespace-nowrap">Get a price</span>
                  <img
                    src="/assets/home-trees/icon-arrow-dark.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
                <TactileLink
                  href="#plans"
                  className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-[var(--sand-on-dark)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-colors hover:bg-white/10"
                >
                  <span className="whitespace-nowrap">See plans</span>
                </TactileLink>
              </div>

              <div className="flex flex-wrap items-center gap-x-[24px] gap-y-3 pt-[4px]">
                {HERO_CHECKS.map((label) => (
                  <div
                    key={label}
                    className="flex shrink-0 items-center gap-[8px]"
                  >
                    <img
                      src="/assets/home-trees/icon-check-sun.svg"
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
          className="w-full bg-[var(--forest)]"
          aria-label="Key guarantees"
          data-name="Proof strip"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-[26px] sm:px-10 lg:px-[120px]">
            {PROOF_ITEMS.map((label) => (
              <div
                key={label}
                className="flex shrink-0 items-center gap-[10px]"
              >
                <img
                  src="/assets/home-trees/icon-check-sun-lg.svg"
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

        {/* 4. Services */}
        <section
          id="services"
          className="w-full bg-[var(--sand)] py-20 lg:py-[112px]"
          data-name="Services"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                Services
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="Three jobs we do every day." />
              </h2>
              <p className="max-w-[780px] font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                Hedges, screens, shrubs, fruit trees and small garden trees. If
                two people can do it safely without heavy machinery, it is ours.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
              {SERVICES.map((service) => (
                <article
                  key={service.title}
                  className="flex flex-col items-start gap-[18px]"
                >
                  <LightboxImage
                    src={service.image}
                    alt={service.title}
                    caption={service.title}
                    containerClassName="h-[288px] w-full rounded-[16px]"
                    imgClassName="h-full w-full rounded-[16px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="flex w-full flex-col items-start gap-[8px]">
                    <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                      {service.title}
                    </h3>
                    <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                      {service.description}
                    </p>
                  </div>
                  <a
                    href={service.href}
                    className="group inline-flex items-center gap-[8px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--eucalypt)]"
                  >
                    <span>{service.linkLabel}</span>
                    <img
                      src="/assets/home-trees/icon-arrow-eucalypt.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. How it works */}
        <section
          className="w-full bg-[var(--sage)] py-20 lg:py-[112px]"
          data-name="How it works"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                How it works
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="A price from a photo. A garden you can be proud of." />
              </h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-[36px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[40px]">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col items-start gap-[12px] border-t border-[var(--ink)] pt-[24px]"
                >
                  <span className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--eucalypt)]">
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

        {/* 6. Before and after (Interactive Slider) */}
        <section
          className="w-full bg-[var(--sand)] py-20 lg:py-[112px]"
          data-name="Before and after"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[40px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                Before and after
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="The difference a proper cut makes." />
              </h2>
            </div>

            <BeforeAfterSlider />
          </div>
        </section>

        {/* 7. Plans */}
        <section
          id="plans"
          className="w-full bg-[var(--sand-deep)] py-20 lg:py-[112px]"
          data-name="Plans"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                Plans
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="A one-off, or put it on a round." />
              </h2>
              <p className="max-w-[780px] font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                Most people start with one visit and move to a round once they
                see the difference.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 items-stretch gap-[24px] lg:grid-cols-3">
              {/* Plan 1: One-off visit */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[rgba(23,32,26,0.22)] px-[32px] py-[36px]">
                <div className="flex flex-col items-start gap-[20px] pb-[28px]">
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                    One-off visit
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                    A single visit to bring it back into line.
                  </p>
                  <div className="flex items-end gap-[10px]">
                    <p className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--ink)]">
                      $240
                    </p>
                    <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--slate)]">
                      from
                    </p>
                  </div>
                  <ul className="flex w-full flex-col gap-[12px]">
                    {[
                      "Hedges trimmed, small trees pruned",
                      "Edges tidied",
                      "Green waste taken away",
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-[12px]"
                      >
                        <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--sage)]">
                          <img
                            src="/assets/home-trees/icon-check-eucalypt.svg"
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
                  href="#quote-form"
                  className="inline-flex w-full items-center justify-center gap-[10px] rounded-[8px] bg-[var(--forest)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-95"
                >
                  <span>Get a price</span>
                  <img
                    src="/assets/home-trees/icon-arrow-light.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
              </div>

              {/* Plan 2: Seasonal round (Featured dark card) */}
              <div className="flex flex-col justify-between rounded-[20px] bg-[var(--forest)] px-[32px] py-[36px]">
                <div className="flex flex-col items-start gap-[20px] pb-[28px]">
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--sand-on-dark)]">
                    Seasonal round
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.85)]">
                    Four visits a year, timed to how your garden grows.
                  </p>
                  <div className="flex items-end gap-[10px]">
                    <p className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--hedges-sun)]">
                      $185
                    </p>
                    <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--sand-on-dark)]">
                      per visit
                    </p>
                  </div>
                  <ul className="flex w-full flex-col gap-[12px]">
                    {[
                      "Everything in a one-off visit",
                      "A lower price per visit",
                      "We book the visits for you",
                      "Change or stop the round when you need to",
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-[12px]"
                      >
                        <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--sand-on-dark)]">
                          <img
                            src="/assets/home-trees/icon-check-forest.svg"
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
                  href="#quote-form"
                  className="inline-flex w-full items-center justify-center gap-[10px] rounded-[8px] bg-[var(--hedges-sun)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)] transition-colors hover:brightness-95"
                >
                  <span>Start a round</span>
                  <img
                    src="/assets/home-trees/icon-arrow-dark.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
              </div>

              {/* Plan 3: Body corporate and commercial */}
              <div className="flex flex-col justify-between rounded-[20px] border border-[rgba(23,32,26,0.22)] px-[32px] py-[36px]">
                <div className="flex flex-col items-start gap-[20px] pb-[28px]">
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                    Body corporate and commercial
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                    Shared driveways, complexes, schools and shopfronts.
                  </p>
                  <div className="flex items-end">
                    <p className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--ink)]">
                      Quoted
                    </p>
                  </div>
                  <ul className="flex w-full flex-col gap-[12px]">
                    {[
                      "One price for the whole site",
                      "A set schedule and one contact",
                      "Insurance certificates on request",
                    ].map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-[12px]"
                      >
                        <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--sage)]">
                          <img
                            src="/assets/home-trees/icon-check-eucalypt.svg"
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
                  href="#quote-form"
                  className="inline-flex w-full items-center justify-center gap-[10px] rounded-[8px] bg-[var(--forest)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-95"
                >
                  <span>Request a quote</span>
                  <img
                    src="/assets/home-trees/icon-arrow-light.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Got a tree / Sister company Prestige Pruning */}
        <section
          className="w-full bg-[var(--forest)] py-20 lg:py-[112px]"
          data-name="Got a tree"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
            <div className="flex flex-1 flex-col items-start gap-[24px]">
              {/* Prestige Pruning reverse horizontal logo */}
              <div className="flex items-center gap-[10.12px]">
                <img
                  src="/assets/home-trees/logo-pruning-reverse.svg"
                  alt="Prestige Pruning"
                  className="h-[46px] w-[57.5px] shrink-0"
                />
                <div className="flex flex-col items-start gap-[2.76px] whitespace-nowrap">
                  <p className="font-outfit text-[16.421px] leading-none tracking-[0.4926px] text-[var(--sand-on-dark)]">
                    <span className="font-bold">PRESTIGE </span>
                    <span className="font-light">PRUNING</span>
                  </p>
                  <p className="font-dm-sans text-[6.9px] font-semibold uppercase leading-none tracking-[1.242px] text-[var(--leaf)]">
                    Tree management
                  </p>
                </div>
              </div>

              <h2 className="font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--sand-on-dark)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="Bigger tree? Bigger site?" />
              </h2>

              <p className="max-w-[560px] font-dm-sans text-[19px] font-normal leading-[30px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
                Our sister company Prestige Pruning takes on large trees, big
                removals, and school, council and commercial sites. Same
                standards, bigger gear.
              </p>

              <TactileLink
                href="/"
                className="inline-flex shrink-0 items-center gap-[10px] rounded-[8px] bg-[var(--leaf)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)] transition-colors hover:brightness-95"
              >
                <span className="whitespace-nowrap">
                  Go to Prestige Pruning
                </span>
                <img
                  src="/assets/home-trees/icon-arrow-dark.svg"
                  alt=""
                  className="h-[18px] w-[18px] shrink-0"
                />
              </TactileLink>
            </div>

            <LightboxImage
              src="/assets/home-trees/photo-pruning-crew.png"
              alt="Prestige Pruning crew performing a crane-assisted tree removal"
              caption="Prestige Pruning — large trees, big removals and commercial sites"
              containerClassName="h-[300px] w-full rounded-[20px] sm:h-[360px] lg:w-[480px] lg:shrink-0"
              imgClassName="h-full w-full rounded-[20px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </section>

        {/* 9. Join the network */}
        <section
          id="join-network"
          className="w-full bg-[var(--sage)] py-20 lg:py-[112px]"
          data-name="Join the network"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
            <div className="flex w-full flex-col items-start gap-[28px] lg:w-[480px] lg:shrink-0">
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                  For arborists and skilled gardeners
                </p>
                <h2 className="font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="Run your own round. We send the work." />
                </h2>
                <p className="font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                  Prestige Home Trees partners are independent operators. We
                  bring the bookings, the brand and the payment system. You
                  bring the skill and the gear.
                </p>
              </div>

              <TactileLink
                href="#quote-form"
                className="inline-flex shrink-0 items-center gap-[10px] rounded-[8px] bg-[var(--forest)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-opacity hover:opacity-95"
              >
                <span>Apply to join</span>
                <img
                  src="/assets/home-trees/icon-arrow-light.svg"
                  alt=""
                  className="h-[18px] w-[18px] shrink-0"
                />
              </TactileLink>
            </div>

            <div className="flex w-full flex-1 flex-col gap-[24px]">
              {/* What you get */}
              <div className="flex w-full flex-col items-start gap-[16px] rounded-[20px] bg-[var(--sand)] p-[32px]">
                <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                  What you get
                </h3>
                <ul className="flex w-full flex-col gap-[16px]">
                  {WHAT_YOU_GET.map((item) => (
                    <li key={item} className="flex items-start gap-[12px]">
                      <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--hedges-sun)]">
                        <img
                          src="/assets/home-trees/icon-check-forest.svg"
                          alt=""
                          className="h-[14px] w-[14px] shrink-0"
                        />
                      </div>
                      <span className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--ink)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What we ask */}
              <div className="flex w-full flex-col items-start gap-[16px] rounded-[20px] bg-[var(--sand)] p-[32px]">
                <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                  What we ask
                </h3>
                <ul className="flex w-full flex-col gap-[16px]">
                  {WHAT_WE_ASK.map((item) => (
                    <li key={item} className="flex items-start gap-[12px]">
                      <div className="mt-0.5 flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--hedges-sun)]">
                        <img
                          src="/assets/home-trees/icon-check-forest.svg"
                          alt=""
                          className="h-[14px] w-[14px] shrink-0"
                        />
                      </div>
                      <span className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--ink)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 10. Reviews */}
        <section
          id="reviews"
          className="w-full bg-[var(--sand)] py-20 lg:py-[112px]"
          data-name="Reviews"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                Reviews
              </p>
              <h2 className="max-w-[780px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="What customers say." />
              </h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
              {REVIEWS.map((review, index) => (
                <article
                  key={index}
                  className="flex flex-col items-start gap-[20px] rounded-[16px] border border-[var(--line)] bg-[var(--sand-deep)] p-[32px]"
                >
                  <div className="flex items-center gap-[4px]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <img
                        key={i}
                        src="/assets/home-trees/icon-star.svg"
                        alt=""
                        className="h-[18px] w-[18px] shrink-0"
                      />
                    ))}
                  </div>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)]">
                    {review.text}
                  </p>
                  <div className="flex flex-col items-start gap-[2px] font-dm-sans text-[14px] leading-[22px]">
                    <p className="font-medium text-[var(--ink)]">
                      {review.author}
                    </p>
                    <p className="font-normal text-[var(--slate)]">
                      {review.source}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 11. FAQ & Suburbs */}
        <HomeTreesFaqSection />

        {/* 12. Garden & Hedge Guides (SEO & GEO) */}
        <NewsSection brand="home-trees" />

        {/* 13. Quote Form */}
        <HomeTreesQuoteForm />
      </main>

      {/* 13. Footer */}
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
                aria-label="Prestige Home Trees Home"
              >
                <img
                  src="/assets/home-trees/logo-mark-reverse.svg"
                  alt="Prestige Home Trees logo"
                  className="h-[44px] w-[61.947px] shrink-0"
                />
                <div className="flex shrink-0 flex-col items-start gap-[2.64px] whitespace-nowrap">
                  <p className="font-outfit text-[15.707px] leading-none tracking-[0.4712px] text-[var(--sand-on-dark)]">
                    <span className="font-bold">PRESTIGE</span>
                    <span className="font-light"> HOME TREES</span>
                  </p>
                  <p className="font-dm-sans text-[6.6px] font-semibold uppercase leading-none tracking-[1.188px] text-[var(--hedges-sun)]">
                    Pruning, hedges and small tree work
                  </p>
                </div>
              </a>
              <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)]">
                Hedges, pruning and small tree work at homes across Melbourne.
                Set prices, tidy finishes and the green waste gone.
              </p>
            </div>

            {/* Services */}
            <div className="flex flex-1 flex-col items-start gap-[14px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Services
              </p>
              {FOOTER_SERVICES.map((item) => (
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
            <p>© 2026 Prestige Home Trees. Part of the Prestige group.</p>
            <p className="whitespace-pre-wrap">
              {`Set prices  ·  Qualified arborists  ·  Green waste taken away`}
            </p>
          </div>
        </div>
      </footer>

      {/* 14. Sticky Floating Call CTA */}
      <FloatingCallButton variant="sun" />
    </div>
  );
}
