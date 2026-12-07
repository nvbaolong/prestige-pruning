import Header from "@/components/Header";
import FloatingCallButton from "@/components/FloatingCallButton";
import FlyingBird3D from "@/components/FlyingBird3D";
import LiveFromSite from "@/components/LiveFromSite";
import ServiceAreaSection from "@/components/ServiceAreaSection";
import FaqSection from "@/components/FaqSection";
import NewsSection from "@/components/NewsSection";
import QuoteFormSection from "@/components/QuoteFormSection";
import LightboxImage from "@/components/LightboxImage";
import { TactileLink } from "@/components/TactileLink";
import { TextReveal } from "@/components/interior/text-reveal";

const PROOF_ITEMS = [
  { icon: "/assets/icon-star.svg", label: "5.0 from 22 Google reviews" },
  { icon: "/assets/icon-check.svg", label: "VTIO member" },
  { icon: "/assets/icon-shield.svg", label: "Fully insured" },
  { icon: "/assets/icon-check.svg", label: "Trusted by local councils" },
  { icon: "/assets/icon-leaf.svg", label: "Indigenous-owned and operated" },
];

const SERVICE_PATHS = [
  {
    image: "/assets/photo-path-care.png",
    title: "Care for a tree",
    description:
      "Pruning to the Australian Standard: deadwood out, weight off heavy limbs, bracing where it helps. Good trees stay healthy, safe and standing.",
    linkLabel: "Pruning and tree care",
    href: "#quote-form",
  },
  {
    image: "/assets/photo-path-remove.png",
    title: "Remove a tree",
    description:
      "When a tree has to go, we bring it down piece by piece with ropes and cranes, protect what's underneath and leave the place tidy. Stump ground out too, if you'd like.",
    linkLabel: "Tree removal",
    href: "#quote-form",
  },
  {
    image: "/assets/photo-path-report.png",
    title: "Reports and permits",
    description:
      "Reports for council permits, building work or your own peace of mind, written by arborists who climb trees for a living.",
    linkLabel: "Arborist reports",
    href: "/arborist-reports",
  },
];

const PROCESS_STEPS = [
  {
    num: "01",
    title: "Look",
    description:
      "An arborist walks your site, checks the tree from roots to crown and looks up any council rules that apply.",
  },
  {
    num: "02",
    title: "Talk it through",
    description:
      "You get a plain recommendation and a written quote. Already have an arborist's report? We quote and work to it.",
  },
  {
    num: "03",
    title: "Do it properly",
    description:
      "Our own crew and our own gear. Pruned to the standard or taken down in sections, with care for everything underneath.",
  },
  {
    num: "04",
    title: "Leave it tidy",
    description:
      "Timber chipped, paths and lawns raked and blown down. The mulch is yours if you want it for the garden.",
  },
];

const HABITAT_POINTS = [
  "Wildlife boxes and carved hollows for birds, bats, lizards and marsupials",
  "Habitat seminars delivered for local councils",
  "Local scar trees identified and protected",
  "Work alongside zoologists to protect wildlife",
];

const PROJECTS = [
  {
    image: "/assets/photo-work-1.png",
    meta: "Pruning  ·  Eltham",
    title: "Crown lift and deadwood removal on a mature eucalypt",
  },
  {
    image: "/assets/photo-work-2.png",
    meta: "Removal  ·  Diamond Creek",
    title: "Sectional removal over a tight driveway",
  },
  {
    image: "/assets/photo-work-3.png",
    meta: "Habitat  ·  Greensborough",
    title: "Storm-damaged gum kept as a habitat tree",
  },
];

const REVIEWS = [
  {
    text: "Luke and the crew took down a huge storm-damaged river red gum right next to our shed without a scratch on the garden beds. Everything was chipped and raked spotless before they left.",
    author: "Sarah Mitchell",
    source: "Eltham · Google review",
  },
  {
    text: "Refreshingly honest. Another mob quoted to remove our 30-year-old yellow box; Luke assessed it, deadwooded and weight-reduced it to AS 4373 instead. Looks brilliant and saved the tree.",
    author: "David Chen",
    source: "Diamond Creek · Google review",
  },
  {
    text: "We used Prestige Pruning for our school grounds audit and holiday pruning works. SWMS, traffic control and certificates of currency were sorted without us chasing a thing.",
    author: "Karen O'Connor",
    source: "Greensborough · Google review",
  },
];

const AUDIENCES = [
  {
    title: "Homeowners",
    description:
      "Pruning, removals and straight advice for the trees you live with.",
  },
  {
    title: "Councils and government",
    description:
      "Contract experience, traffic control and documented safety systems.",
  },
  {
    title: "Schools and aged care",
    description: "Tree audits and management plans that keep grounds safe.",
  },
  {
    title: "Builders and developers",
    description: "Construction impact assessments and reports for permits.",
  },
];

const FOOTER_SERVICES = [
  "Pruning and tree care",
  "Tree removal",
  "Stump grinding",
  "Cabling and bracing",
  "Habitat creation",
  "Arborist reports",
];

const FOOTER_COMPANY = [
  { label: "About us", href: "#habitat" },
  { label: "Our approach", href: "#our-approach" },
  { label: "Projects", href: "#projects" },
  { label: "Prestige Home Trees", href: "/home-trees" },
  { label: "Prestige Arborist Reports", href: "/arborist-reports" },
  { label: "Safety and quality", href: "#who-we-help" },
  { label: "Certificates of currency", href: "#quote-form" },
];

export default function Home() {
  return (
    <div id="top" className="flex min-h-screen w-full flex-col bg-[var(--sand)]">
      {/* 1. Header */}
      <Header />

      <main className="flex w-full flex-1 flex-col">
        {/* 2. Hero */}
        <section
          className="relative flex min-h-[620px] w-full items-center overflow-hidden lg:h-[700px]"
          data-name="Hero"
        >
          <img
            src="/assets/photo-hero.png"
            alt="Qualified arborist pruning a tree in Melbourne's north-east"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[rgba(13,28,20,0.92)] via-[rgba(13,28,20,0.62)] via-50% to-[rgba(13,28,20,0.05)]"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col items-start px-6 py-20 sm:px-10 lg:px-[120px] lg:py-0">
            <div className="flex flex-col items-start gap-[28px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)] whitespace-pre-wrap">
                {`Qualified arborists  ·  Melbourne's north-east`}
              </p>

              <h1 className="max-w-[720px] font-outfit text-[48px] font-semibold leading-[54px] tracking-[-1.2px] text-[var(--sand-on-dark)] sm:text-[62px] sm:leading-[68px] lg:text-[72px] lg:leading-[78px] lg:tracking-[-1.44px]">
                <span className="block">
                  <TextReveal text="Whatever your" startOnView={false} />
                </span>
                <span className="block">
                  <TextReveal text="tree needs." startOnView={false} />
                </span>
                <span className="block font-light">
                  <TextReveal text="Done properly." startOnView={false} />
                </span>
              </h1>

              <p className="max-w-[600px] font-dm-sans text-[18px] font-normal leading-[29px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
                Qualified arborists for Melbourne&apos;s north-east. We prune,
                remove and manage trees to an arborist&apos;s report or our own
                assessment, with our own crews and machinery.
              </p>

              <div className="flex flex-wrap items-center gap-[16px] pt-[12px]">
                <TactileLink
                  href="#quote-form"
                  className="inline-flex shrink-0 items-center gap-[10px] rounded-[8px] bg-[var(--leaf)] px-[26px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--ink)] transition-colors hover:brightness-95"
                >
                  <span className="whitespace-nowrap">Request a quote</span>
                  <img
                    src="/assets/icon-arrow.svg"
                    alt=""
                    className="h-[18px] w-[18px] shrink-0"
                  />
                </TactileLink>
                <TactileLink
                  href="tel:0439866225"
                  className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-[var(--sand-on-dark)] px-[26px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-colors hover:bg-white/10"
                >
                  <span className="whitespace-nowrap">Call 0439 866 225</span>
                </TactileLink>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Proof strip */}
        <section
          className="w-full bg-[var(--forest)]"
          aria-label="Credentials and trust signals"
          data-name="Proof strip"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-[28px] sm:px-10 lg:px-[120px]">
            {PROOF_ITEMS.map((item) => (
              <div
                key={item.label}
                className="flex shrink-0 items-center gap-[10px]"
              >
                <img
                  src={item.icon}
                  alt=""
                  className="h-[18px] w-[18px] shrink-0"
                />
                <p className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)] whitespace-nowrap">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. What do you need */}
        <section
          id="services"
          className="w-full bg-[var(--sand)] py-20 lg:py-[120px]"
          data-name="What do you need"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                  What do you need?
                </p>
                <h2 className="max-w-[620px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="Prune it, save it or take it down. We'll tell you straight." />
                </h2>
              </div>
              <p className="max-w-[460px] font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                Some trees need a prune. Some need support. Some need to come
                down. We work to your arborist&apos;s report, or assess the tree
                ourselves and tell you which, and why.
              </p>
            </div>

            <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
              {SERVICE_PATHS.map((card) => (
                <article
                  key={card.title}
                  className="flex flex-col items-start gap-[20px]"
                >
                  <div className="relative h-[290px] w-full overflow-hidden rounded-[16px]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="h-full w-full rounded-[16px] object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  </div>
                  <div className="flex w-full flex-col items-start gap-[10px]">
                    <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                      {card.title}
                    </h3>
                    <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                      {card.description}
                    </p>
                  </div>
                  <a
                    href={card.href}
                    className="group inline-flex items-center gap-[8px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--eucalypt)]"
                  >
                    <span>{card.linkLabel}</span>
                    <img
                      src="/assets/icon-arrow-eucalypt.svg"
                      alt=""
                      className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. How we work */}
        <section
          id="our-approach"
          className="w-full bg-[var(--sand-deep)] py-20 lg:py-[120px]"
          data-name="How we work"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                How we work
              </p>
              <h2 className="max-w-[720px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="We look before we cut." />
              </h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-[36px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[48px]">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="flex flex-col items-start gap-[14px] border-t-[1.5px] border-[var(--ink)] pt-[28px]"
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

        {/* 6. We do not lop */}
        <section
          className="w-full bg-[var(--forest)] py-20 lg:py-[120px]"
          data-name="We do not lop"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[80px] lg:px-[120px]">
            {/* Left Copy */}
            <div className="flex flex-1 flex-col items-start gap-[28px]">
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                  Our standard
                </p>
                <h2 className="max-w-[520px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--sand-on-dark)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="We don't lop trees. Ever." />
                </h2>
              </div>

              <p className="font-dm-sans text-[19px] font-normal leading-[30px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
                Lopping hacks branches back to stubs. The tree gets stressed,
                loses its shape and throws out weak regrowth that&apos;s more
                likely to come down later.
              </p>

              <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)]">
                We prune the way the Australian Standard (AS 4373) sets out. The
                right cut in the right place keeps a tree strong, good looking
                and around for a lot longer.
              </p>

              <TactileLink
                href="#quote-form"
                className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-[var(--sand-on-dark)] px-[26px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-colors hover:bg-white/10"
              >
                How we prune
              </TactileLink>
            </div>

            {/* Right Comparison Cards with interior.dev Lightbox */}
            <div className="grid w-full grid-cols-1 gap-[20px] sm:grid-cols-2 lg:w-auto lg:shrink-0">
              {/* Lopped */}
              <div className="flex flex-col items-start gap-[14px]">
                <LightboxImage
                  src="/assets/photo-compare-lopped.png"
                  alt="Example of a lopped tree"
                  caption="Lopped — stubs cause stress and weak regrowth"
                  containerClassName="h-[360px] w-full rounded-[16px] sm:h-[400px] lg:w-[290px]"
                  imgClassName="h-full w-full rounded-[16px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="flex items-center gap-[10px]">
                  <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[rgba(243,239,228,0.18)]">
                    <img
                      src="/assets/icon-x.svg"
                      alt=""
                      className="h-[14px] w-[14px] shrink-0"
                    />
                  </div>
                  <p className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)]">
                    Lopped
                  </p>
                </div>
              </div>

              {/* Pruned to AS 4373 */}
              <div className="flex flex-col items-start gap-[14px]">
                <LightboxImage
                  src="/assets/photo-compare-pruned.png"
                  alt="Example of a tree pruned to AS 4373"
                  caption="Pruned to Australian Standard AS 4373"
                  containerClassName="h-[360px] w-full rounded-[16px] sm:h-[400px] lg:w-[290px]"
                  imgClassName="h-full w-full rounded-[16px] object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div className="flex items-center gap-[10px]">
                  <div className="flex h-[26px] w-[26px] shrink-0 items-center justify-center rounded-full bg-[var(--leaf)]">
                    <img
                      src="/assets/icon-check-dark.svg"
                      alt=""
                      className="h-[14px] w-[14px] shrink-0"
                    />
                  </div>
                  <p className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)]">
                    Pruned to AS 4373
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Habitat and Country */}
        <section
          id="habitat"
          className="w-full bg-[var(--sand)] py-20 lg:py-[120px]"
          data-name="Habitat and Country"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
            {/* Left Photo */}
            <LightboxImage
              src="/assets/photo-habitat.png"
              alt="Rainbow lorikeet perched at a tree hollow"
              caption="Habitat hollow — a home in every tree"
              containerClassName="h-[460px] w-full rounded-[16px] sm:h-[580px] lg:h-[660px] lg:w-[560px] lg:shrink-0"
              imgClassName="h-full w-full rounded-[16px] object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />

            {/* Right Copy */}
            <div className="flex flex-1 flex-col items-start gap-[28px]">
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                  Habitat and Country
                </p>
                <h2 className="max-w-[540px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="A home in every tree." />
                </h2>
              </div>

              <p className="font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
                Prestige Pruning is Indigenous-owned and operated. To us, caring
                for a tree means caring for what lives in it and what it means
                to this place.
              </p>

              <ul className="flex w-full flex-col gap-[16px]">
                {HABITAT_POINTS.map((point) => (
                  <li
                    key={point}
                    className="flex w-full items-start gap-[14px]"
                  >
                    <div className="mt-0.5 flex h-[28px] w-[28px] shrink-0 items-center justify-center rounded-full bg-[var(--sage)]">
                      <img
                        src="/assets/icon-check-eucalypt.svg"
                        alt=""
                        className="h-[15px] w-[15px] shrink-0"
                      />
                    </div>
                    <p className="flex-1 font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--ink)]">
                      {point}
                    </p>
                  </li>
                ))}
              </ul>

              {/* 100 yrs Fact Card */}
              <div className="flex w-full flex-col items-start gap-[20px] rounded-[16px] bg-[var(--sand-deep)] px-[28px] py-[24px] sm:flex-row sm:items-center sm:gap-[28px] sm:px-[32px] sm:py-[28px]">
                <p className="shrink-0 font-outfit text-[48px] font-light leading-[54px] tracking-[-0.56px] text-[var(--eucalypt)] sm:text-[56px] sm:leading-[60px]">
                  100 yrs
                </p>
                <p className="flex-1 font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--ink)]">
                  That&apos;s how long a natural hollow can take to form. We can
                  carve one into a tree you already have, ready for someone to
                  move in.
                </p>
              </div>

              {/* Owner */}
              <div className="flex items-center gap-[16px]">
                <div
                  className="h-[64px] w-[64px] shrink-0 rounded-full bg-[var(--moss)]"
                  aria-hidden="true"
                />
                <div className="flex flex-col items-start">
                  <p className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--ink)]">
                    Luke Johnson
                  </p>
                  <p className="font-dm-sans text-[14px] font-normal leading-[22px] text-[var(--slate)]">
                    Owner-manager. Third-generation Diamond Valley local.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. Recent work */}
        <section
          id="projects"
          className="w-full bg-[var(--sand-deep)] py-20 lg:py-[120px]"
          data-name="Recent work"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                  Recent work
                </p>
                <h2 className="max-w-[640px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="Careful work, close to home." />
                </h2>
              </div>
              <TactileLink
                href="#quote-form"
                className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-[var(--ink)] px-[26px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--sand)]"
              >
                See all projects
              </TactileLink>
            </div>

            <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
              {PROJECTS.map((project) => (
                <article
                  key={project.title}
                  className="flex flex-col overflow-hidden rounded-[16px] bg-[var(--sand)]"
                >
                  <LightboxImage
                    src={project.image}
                    alt={project.title}
                    caption={`${project.meta} — ${project.title}`}
                    containerClassName="h-[280px] w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="flex flex-col items-start gap-[10px] px-[28px] pb-[28px] pt-[24px]">
                    <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)] whitespace-pre-wrap">
                      {project.meta}
                    </p>
                    <h3 className="font-dm-sans text-[19px] font-semibold leading-[28px] text-[var(--ink)]">
                      {project.title}
                    </h3>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Live from site (Interactive) */}
        <LiveFromSite />

        {/* 10. Reviews */}
        <section
          id="reviews"
          className="w-full bg-[var(--sand)] py-20 lg:py-[120px]"
          data-name="Reviews"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex w-full flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
              <div className="flex flex-col items-start gap-[16px]">
                <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                  Reviews
                </p>
                <h2 className="max-w-[560px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                  <TextReveal text="What the neighbours say." />
                </h2>
              </div>

              <div className="flex items-center gap-[20px]">
                <p className="font-outfit text-[56px] font-light leading-[60px] tracking-[-0.56px] text-[var(--ink)]">
                  5.0
                </p>
                <div className="flex flex-col items-start gap-[6px]">
                  <div className="flex items-center gap-[4px]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <img
                        key={i}
                        src="/assets/icon-star-large.svg"
                        alt=""
                        className="h-[20px] w-[20px] shrink-0"
                      />
                    ))}
                  </div>
                  <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--slate)]">
                    From 22 Google reviews
                  </p>
                </div>
              </div>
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
                        src="/assets/icon-star.svg"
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

        {/* 11. Who we work for */}
        <section
          id="who-we-help"
          className="w-full bg-[var(--sand-deep)] py-20 lg:py-[120px]"
          data-name="Who we work for"
        >
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
            <div className="flex flex-col items-start gap-[16px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
                Who we work for
              </p>
              <h2 className="max-w-[760px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
                <TextReveal text="The standard councils ask for, at your place." />
              </h2>
            </div>

            <div className="grid w-full grid-cols-1 gap-[36px] sm:grid-cols-2 lg:grid-cols-4 lg:gap-[40px]">
              {AUDIENCES.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col items-start gap-[12px] border-t-[1.5px] border-[var(--ink)] pt-[24px]"
                >
                  <h3 className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 12. Where we work (Interactive) */}
        <ServiceAreaSection />

        {/* 13. FAQ (Interactive with interior.dev useAccordion + useAutoHeight) */}
        <FaqSection />

        {/* 14. News & Tree Guides (SEO & GEO) */}
        <NewsSection brand="pruning" />

        {/* 15. Quote Form (Interactive with interior.dev useCopyToClipboard + useAsyncAction) */}
        <QuoteFormSection />
      </main>

      {/* 15. Footer */}
      <footer
        className="w-full bg-[var(--ink)] pb-[40px] pt-[88px]"
        data-name="Footer"
      >
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
          <div className="grid w-full grid-cols-1 gap-12 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between">
            {/* Brand column */}
            <div className="flex w-full max-w-[340px] flex-col items-start gap-[20px]">
              <a
                href="#top"
                className="flex shrink-0 items-center gap-[11.04px]"
                aria-label="Prestige Pruning Home"
              >
                <div className="relative h-[46px] w-[57.5px] shrink-0">
                  <img
                    src="/assets/logo-double-p-dark.svg"
                    alt="Prestige Pruning logo"
                    className="block h-[46px] w-[57.5px]"
                  />
                </div>
                <div className="flex shrink-0 flex-col items-start gap-[2.3px] whitespace-nowrap">
                  <p className="font-outfit text-[16.29px] leading-none tracking-[0.4887px] text-[var(--sand-on-dark)]">
                    <span className="font-bold">PRESTIGE</span>
                    <span className="font-light"> PRUNING</span>
                  </p>
                  <p className="font-dm-sans text-[7px] font-semibold uppercase leading-[1.1] tracking-[1.26px] text-[var(--leaf)]">
                    Tree management
                  </p>
                </div>
              </a>
              <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)]">
                Qualified arborists looking after Melbourne trees, the people
                under them and the wildlife in them.
              </p>
            </div>

            {/* Services */}
            <div className="flex flex-col items-start gap-[14px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Services
              </p>
              {FOOTER_SERVICES.map((label) => (
                <a
                  key={label}
                  href="#services"
                  className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)] transition-colors hover:text-[var(--sand-on-dark)]"
                >
                  {label}
                </a>
              ))}
            </div>

            {/* Company */}
            <div className="flex flex-col items-start gap-[14px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Company
              </p>
              {FOOTER_COMPANY.map((item) => (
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
            <div className="flex flex-col items-start gap-[14px]">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Contact
              </p>
              <a
                href="tel:0439866225"
                className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)] transition-colors hover:text-[var(--sand-on-dark)]"
              >
                0439 866 225
              </a>
              <a
                href="mailto:arborists@prestigepruning.com.au"
                className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)] transition-colors hover:text-[var(--sand-on-dark)]"
              >
                arborists@prestigepruning.com.au
              </a>
              <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)]">
                Servicing all of metropolitan Melbourne
              </p>

              {/* Empty corner spot on the right side of the footer where the 3D bird stands */}
              <div
                id="bird-perch"
                aria-hidden="true"
                className="mt-10 h-[36px] w-[120px] self-end"
              />
            </div>
          </div>

          <div className="relative flex w-full flex-col items-start justify-between gap-4 border-t border-[rgba(243,239,228,0.16)] pt-[28px] font-dm-sans text-[14px] font-normal leading-[22px] text-[rgba(243,239,228,0.66)] sm:flex-row sm:items-center">
            <p>© 2026 Prestige Pruning Tree Management Pty Ltd</p>
            <p className="whitespace-pre-wrap">
              {`Indigenous-owned and operated  ·  Fully insured  ·  VTIO member`}
            </p>
          </div>
        </div>
      </footer>

      {/* 3D Animated Bird flying over Hero, zig-zagging on scroll, perching on Footer */}
      <FlyingBird3D />

      {/* Sticky Floating Call CTA */}
      <FloatingCallButton />
    </div>
  );
}
