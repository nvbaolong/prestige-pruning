"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TextReveal } from "@/components/interior/text-reveal";
import { TactileButton } from "@/components/TactileLink";

const SEGMENT_SPRING = {
  type: "spring",
  stiffness: 520,
  damping: 34,
  mass: 0.45,
} as const;

type JobStep = {
  label: string;
  status: "done" | "active" | "pending";
};

type SiteVideo = {
  id: string;
  isLive: boolean;
  title: string;
  meta: string;
  groundImage: string;
  canopyImage: string;
  viewerCountGround: string;
  viewerCountCanopy: string;
  details: { label: string; value: string }[];
  steps: JobStep[];
};

const SITE_VIDEOS: SiteVideo[] = [
  {
    id: "eltham-live",
    isLive: true,
    title: "Sectional removal of a storm-damaged gum",
    meta: "Eltham  ·  Started 9:40 am  ·  Crew of four",
    groundImage: "/assets/photo-path-remove.png",
    canopyImage: "/assets/photo-path-care.png",
    viewerCountGround: "128 watching",
    viewerCountCanopy: "134 watching",
    details: [
      { label: "Work", value: "Sectional removal" },
      { label: "Tree", value: "River red gum" },
      { label: "Where", value: "Eltham" },
      { label: "Equipment", value: "Crane, chipper, rigging" },
    ],
    steps: [
      { label: "Site set-up and traffic control", status: "done" },
      { label: "Climber in the canopy", status: "done" },
      { label: "Lowering sections", status: "active" },
      { label: "Stump grinding", status: "pending" },
      { label: "Clean-up", status: "pending" },
    ],
  },
  {
    id: "eltham-crown-lift",
    isLive: false,
    title: "Crown lift and deadwood removal on a mature eucalypt",
    meta: "Eltham  ·  Recorded 24 Sep  ·  Crew of three",
    groundImage: "/assets/photo-work-1.png",
    canopyImage: "/assets/photo-path-care.png",
    viewerCountGround: "412 views",
    viewerCountCanopy: "412 views",
    details: [
      { label: "Work", value: "Crown lift & deadwooding" },
      { label: "Tree", value: "Manna gum" },
      { label: "Where", value: "Eltham" },
      { label: "Equipment", value: "Climbing gear, chipper" },
    ],
    steps: [
      { label: "Site set-up and traffic control", status: "done" },
      { label: "Climber in the canopy", status: "done" },
      { label: "Crown lift & deadwooding", status: "done" },
      { label: "Branch chipping & mulching", status: "done" },
      { label: "Clean-up", status: "done" },
    ],
  },
  {
    id: "greensborough-habitat",
    isLive: false,
    title: "Carving a habitat hollow in a storm-damaged gum",
    meta: "Greensborough  ·  Recorded 18 Sep  ·  Crew of three",
    groundImage: "/assets/photo-work-3.png",
    canopyImage: "/assets/photo-habitat.png",
    viewerCountGround: "685 views",
    viewerCountCanopy: "685 views",
    details: [
      { label: "Work", value: "Habitat creation" },
      { label: "Tree", value: "Yellow box" },
      { label: "Where", value: "Greensborough" },
      { label: "Equipment", value: "Rigging, carving tools" },
    ],
    steps: [
      { label: "Site set-up and wildlife check", status: "done" },
      { label: "Climber in the canopy", status: "done" },
      { label: "Removing hazard limbs", status: "done" },
      { label: "Carving habitat hollow", status: "done" },
      { label: "Clean-up", status: "done" },
    ],
  },
];

const UPCOMING_STREAMS = [
  {
    id: "stream-1",
    day: "08",
    month: "Oct",
    title: "Carving a habitat hollow",
    meta: "Thu 8:00 am  ·  Greensborough",
  },
  {
    id: "stream-2",
    day: "13",
    month: "Oct",
    title: "Crown reduction on a heritage oak",
    meta: "Tue 7:30 am  ·  Montmorency",
  },
  {
    id: "stream-3",
    day: "16",
    month: "Oct",
    title: "Bracing a split trunk",
    meta: "Fri 9:00 am  ·  Diamond Creek",
  },
];

export default function LiveFromSite() {
  const reduced = useReducedMotion();
  const [videoIndex, setVideoIndex] = useState(0);
  const [camera, setCamera] = useState<"ground" | "canopy">("ground");
  const [isPlaying, setIsPlaying] = useState(false);
  const [remindedIds, setRemindedIds] = useState<string[]>([]);

  const currentVideo = SITE_VIDEOS[videoIndex];
  const canGoPrev = videoIndex > 0;
  const canGoNext = videoIndex < SITE_VIDEOS.length - 1;

  const goPrev = () => {
    if (!canGoPrev) return;
    setVideoIndex((i) => i - 1);
    setCamera("ground");
    setIsPlaying(false);
  };

  const goNext = () => {
    if (!canGoNext) return;
    setVideoIndex((i) => i + 1);
    setCamera("ground");
    setIsPlaying(false);
  };

  const toggleReminder = (id: string) => {
    setRemindedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section
      id="live"
      className="w-full bg-[var(--forest)] py-20 lg:py-[120px]"
      data-name="Live from site"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[56px] px-6 sm:px-10 lg:px-[120px]">
        {/* Header Row */}
        <div className="flex w-full flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start gap-[16px]">
            <div className="flex items-center gap-[10px]">
              <img
                src="/assets/dot-live-green.svg"
                alt=""
                className="h-[10px] w-[10px] shrink-0"
              />
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Live from site
              </p>
            </div>
            <h2 className="max-w-[640px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--sand-on-dark)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Come and watch us work." />
            </h2>
            <p className="max-w-[640px] font-dm-sans text-[19px] font-normal leading-[30px] text-[rgba(243,239,228,0.86)] sm:text-[21px] sm:leading-[33px]">
              When there&apos;s a job worth seeing, we put a camera on it. Watch
              qualified arborists at work, from the first rope to the last rake
              of the lawn.
            </p>
          </div>

          {/* Video Navigation Controls (Previous / Next) */}
          <div className="flex shrink-0 items-center gap-[12px]">
            <span className="mr-1 font-dm-sans text-[14px] font-medium leading-[22px] text-[rgba(243,239,228,0.66)] tabular-nums">
              {videoIndex + 1} / {SITE_VIDEOS.length}
            </span>

            <TactileButton
              onClick={goPrev}
              disabled={!canGoPrev}
              className="inline-flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[var(--sand-on-dark)]/40 bg-[rgba(243,239,228,0.06)] text-[var(--sand-on-dark)] transition-colors hover:border-[var(--sand-on-dark)] hover:bg-[rgba(243,239,228,0.14)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--sand-on-dark)]/40 disabled:hover:bg-[rgba(243,239,228,0.06)]"
            >
              <span className="sr-only">Newer video</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12.5 4.5L7 10L12.5 15.5" />
              </svg>
            </TactileButton>

            <TactileButton
              onClick={goNext}
              disabled={!canGoNext}
              className="inline-flex h-[52px] w-[52px] cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[var(--sand-on-dark)]/40 bg-[rgba(243,239,228,0.06)] text-[var(--sand-on-dark)] transition-colors hover:border-[var(--sand-on-dark)] hover:bg-[rgba(243,239,228,0.14)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--sand-on-dark)]/40 disabled:hover:bg-[rgba(243,239,228,0.06)]"
            >
              <span className="sr-only">Previous video</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7.5 4.5L13 10L7.5 15.5" />
              </svg>
            </TactileButton>
          </div>
        </div>

        {/* Main Video + Job Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentVideo.id}
            initial={reduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="flex w-full flex-col items-stretch gap-[32px] lg:flex-row lg:items-start"
          >
            {/* Video Player */}
            <div className="relative h-[340px] w-full overflow-hidden rounded-[16px] sm:h-[450px] lg:w-[800px] lg:shrink-0">
              <img
                src={
                  camera === "ground"
                    ? currentVideo.groundImage
                    : currentVideo.canopyImage
                }
                alt={currentVideo.title}
                className="absolute inset-0 h-full w-full rounded-[16px] object-cover transition-all duration-500"
              />
              <div
                className="absolute inset-0"
                style={{
                  backgroundImage:
                    "linear-gradient(180deg, rgba(10, 20, 15, 0.55) 0%, rgba(10, 20, 15, 0) 35%, rgba(10, 20, 15, 0) 60%, rgba(10, 20, 15, 0.88) 100%)",
                }}
              />

              {/* Top Left Badges */}
              <div className="absolute left-[20px] top-[20px] flex items-center gap-[8px]">
                {currentVideo.isLive && (
                  <div className="flex items-center gap-[7px] rounded-[6px] bg-[var(--live)] px-[10px] py-[6px]">
                    <img
                      src="/assets/dot-live-white.svg"
                      alt=""
                      className="h-[8px] w-[8px] shrink-0 animate-pulse"
                    />
                    <span className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--sand-on-dark)]">
                      Live
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-[7px] rounded-[6px] bg-[rgba(20,39,28,0.72)] px-[10px] py-[6px] backdrop-blur-xs">
                  <img
                    src="/assets/icon-eye.svg"
                    alt=""
                    className="h-[14px] w-[14px] shrink-0"
                  />
                  <span className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--sand-on-dark)]">
                    {camera === "ground"
                      ? currentVideo.viewerCountGround
                      : currentVideo.viewerCountCanopy}
                  </span>
                </div>
              </div>

              {/* Top Right Camera Switcher with spring-sliding thumb */}
              <div
                role="radiogroup"
                aria-label="Camera angle"
                className="absolute right-[20px] top-[20px] flex items-center gap-[4px] rounded-[8px] bg-[rgba(20,39,28,0.72)] p-[4px] backdrop-blur-xs"
              >
                {(["ground", "canopy"] as const).map((cam) => {
                  const active = camera === cam;
                  return (
                    <button
                      key={cam}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setCamera(cam)}
                      className={`relative flex cursor-pointer items-center gap-[6px] rounded-[6px] px-[12px] py-[6px] font-dm-sans text-[14px] font-medium leading-[22px] transition-colors ${
                        active
                          ? "text-[var(--ink)]"
                          : "text-[var(--sand-on-dark)] hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId={`live-camera-thumb-${currentVideo.id}`}
                          transition={
                            reduced ? { duration: 0 } : SEGMENT_SPRING
                          }
                          className="absolute inset-0 rounded-[6px] bg-[var(--sand)]"
                        />
                      )}
                      <span className="relative z-10 flex items-center gap-[6px]">
                        {active && (
                          <img
                            src="/assets/icon-camera-dark.svg"
                            alt=""
                            className="h-[14px] w-[14px] shrink-0"
                          />
                        )}
                        <span className="whitespace-nowrap">
                          {cam === "ground" ? "Ground cam" : "Canopy cam"}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Play Button */}
              <motion.button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                whileHover={reduced ? undefined : { scale: 1.06 }}
                whileTap={reduced ? undefined : { scale: 0.94 }}
                transition={SEGMENT_SPRING}
                aria-label={isPlaying ? "Pause video" : "Play video"}
                className="absolute left-1/2 top-[170px] flex h-[84px] w-[84px] -translate-x-1/2 cursor-pointer items-center justify-center rounded-full bg-[var(--sand)] shadow-lg"
              >
                {isPlaying ? (
                  <div className="flex items-center gap-2">
                    <span className="h-7 w-2 rounded-xs bg-[var(--ink)]" />
                    <span className="h-7 w-2 rounded-xs bg-[var(--ink)]" />
                  </div>
                ) : (
                  <img
                    src="/assets/icon-play.svg"
                    alt=""
                    className="h-[34px] w-[34px] shrink-0"
                  />
                )}
              </motion.button>

              {/* Bottom Caption */}
              <div className="absolute bottom-[24px] left-[24px] right-[24px] flex flex-col items-start gap-[6px] text-[var(--sand-on-dark)]">
                <p className="font-outfit text-[22px] font-semibold leading-[28px] tracking-[-0.27px] sm:text-[27px] sm:leading-[34px]">
                  {currentVideo.title}
                </p>
                <p className="font-dm-sans text-[14px] font-medium leading-[22px] whitespace-pre-wrap">
                  {currentVideo.meta}
                  {isPlaying ? "  ·  Playing preview" : ""}
                </p>
              </div>
            </div>

            {/* Right Job Panel */}
            <div className="flex w-full flex-col items-start gap-[24px] rounded-[16px] border border-[rgba(243,239,228,0.14)] bg-[rgba(243,239,228,0.06)] p-[28px] lg:w-[368px] lg:shrink-0">
              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                On this job
              </p>

              <div className="flex w-full flex-col gap-[12px] font-dm-sans text-[14px] leading-[22px]">
                {currentVideo.details.map((row) => (
                  <div
                    key={row.label}
                    className="flex w-full items-start justify-between gap-4"
                  >
                    <span className="font-normal text-[rgba(243,239,228,0.66)]">
                      {row.label}
                    </span>
                    <span className="text-right font-medium text-[var(--sand-on-dark)]">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="h-px w-full bg-[rgba(243,239,228,0.14)]" />

              <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                Where they are up to
              </p>

              <div className="flex w-full flex-col gap-[14px]">
                {currentVideo.steps.map((step) => {
                  if (step.status === "done") {
                    return (
                      <div
                        key={step.label}
                        className="flex w-full items-center gap-[12px]"
                      >
                        <div className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[var(--leaf)]">
                          <img
                            src="/assets/icon-check-step.svg"
                            alt=""
                            className="h-[12px] w-[12px] shrink-0"
                          />
                        </div>
                        <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.8)]">
                          {step.label}
                        </p>
                      </div>
                    );
                  }

                  if (step.status === "active") {
                    return (
                      <div
                        key={step.label}
                        className="flex w-full items-center gap-[12px]"
                      >
                        <img
                          src="/assets/icon-step-active.svg"
                          alt=""
                          className="h-[22px] w-[22px] shrink-0"
                        />
                        <p className="flex-1 font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--sand-on-dark)]">
                          {step.label}
                        </p>
                        <span className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--live)]">
                          Now
                        </span>
                      </div>
                    );
                  }

                  return (
                    <div
                      key={step.label}
                      className="flex w-full items-center gap-[12px]"
                    >
                      <div className="h-[22px] w-[22px] shrink-0 rounded-full border-[1.5px] border-[rgba(243,239,228,0.35)]" />
                      <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[rgba(243,239,228,0.55)]">
                        {step.label}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Coming up */}
        <div className="flex w-full flex-col items-start gap-[20px]">
          <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
            Coming up
          </p>
          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3">
            {UPCOMING_STREAMS.map((stream) => {
              const reminded = remindedIds.includes(stream.id);
              return (
                <motion.button
                  key={stream.id}
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.985 }}
                  transition={SEGMENT_SPRING}
                  onClick={() => toggleReminder(stream.id)}
                  className={`flex w-full cursor-pointer items-center gap-[18px] rounded-[12px] border p-[20px] text-left transition-colors ${
                    reminded
                      ? "border-[var(--leaf)] bg-[rgba(156,203,59,0.12)]"
                      : "border-[rgba(243,239,228,0.14)] bg-[rgba(243,239,228,0.06)] hover:border-[rgba(243,239,228,0.28)]"
                  }`}
                >
                  <div className="flex h-[68px] w-[60px] shrink-0 flex-col items-center justify-center rounded-[10px] bg-[rgba(243,239,228,0.08)] py-[8px]">
                    <span className="font-outfit text-[27px] font-semibold leading-[34px] tracking-[-0.27px] text-[var(--sand-on-dark)]">
                      {stream.day}
                    </span>
                    <span className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--leaf)]">
                      {stream.month}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                    <p className="font-dm-sans text-[19px] font-semibold leading-[28px] text-[var(--sand-on-dark)]">
                      {stream.title}
                    </p>
                    <p className="font-dm-sans text-[14px] font-normal leading-[22px] text-[rgba(243,239,228,0.66)] whitespace-pre-wrap">
                      {stream.meta}
                    </p>
                  </div>
                  <img
                    src="/assets/icon-bell.svg"
                    alt={reminded ? "Reminder set" : "Set reminder"}
                    className={`h-[20px] w-[20px] shrink-0 transition-opacity ${
                      reminded ? "opacity-100" : "opacity-80"
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
