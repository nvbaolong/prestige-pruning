"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { TextReveal } from "@/components/interior/text-reveal";

const SUBURBS = [
  { name: "Eltham", query: "Eltham VIC 3095 Australia", zoom: 13 },
  { name: "Diamond Creek", query: "Diamond Creek VIC 3089 Australia", zoom: 13 },
  { name: "Greensborough", query: "Greensborough VIC 3088 Australia", zoom: 13 },
  { name: "Montmorency", query: "Montmorency VIC 3094 Australia", zoom: 13 },
  { name: "Research", query: "Research VIC 3095 Australia", zoom: 13 },
  { name: "Hurstbridge", query: "Hurstbridge VIC 3099 Australia", zoom: 13 },
  { name: "Warrandyte", query: "Warrandyte VIC 3113 Australia", zoom: 13 },
  { name: "Templestowe", query: "Templestowe VIC 3106 Australia", zoom: 13 },
  { name: "All suburbs", query: "Eltham VIC Australia", zoom: 11 },
];

export default function ServiceAreaSection() {
  const reduced = useReducedMotion();
  const [selectedSuburb, setSelectedSuburb] = useState<string>("Eltham");

  const activeConfig =
    SUBURBS.find((s) => s.name === selectedSuburb) ?? SUBURBS[0];

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeConfig.query
  )}&t=m&z=${activeConfig.zoom}&ie=UTF8&iwloc=B&output=embed`;

  return (
    <section
      id="where-we-work"
      className="w-full bg-[var(--sand)] py-20 lg:py-[120px]"
      data-name="Where we work"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-center gap-[56px] px-6 sm:px-10 lg:flex-row lg:gap-[88px] lg:px-[120px]">
        {/* Left Content */}
        <div className="flex flex-1 flex-col items-start gap-[28px]">
          <div className="flex flex-col items-start gap-[16px]">
            <p className="font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] text-[var(--eucalypt)]">
              Where we work
            </p>
            <h2 className="max-w-[560px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text="Diamond Valley locals. All over Melbourne." />
            </h2>
          </div>

          <p className="font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
            We&apos;re out in Melbourne&apos;s north-east every day, and we
            travel across the city for bigger jobs.
          </p>

          <div className="flex w-full flex-wrap items-start gap-[10px]">
            {SUBURBS.map((suburb) => {
              const active = selectedSuburb === suburb.name;
              return (
                <motion.button
                  key={suburb.name}
                  type="button"
                  whileTap={reduced ? undefined : { scale: 0.96 }}
                  onClick={() => setSelectedSuburb(suburb.name)}
                  className={`cursor-pointer rounded-full border px-[18px] py-[10px] font-dm-sans text-[14px] font-medium leading-[22px] transition-colors ${
                    active
                      ? "border-[var(--eucalypt)] bg-[var(--eucalypt)] text-[var(--sand-on-dark)]"
                      : "border-[var(--line)] bg-[var(--sand-deep)] text-[var(--ink)] hover:border-[var(--eucalypt)]"
                  }`}
                >
                  {suburb.name}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right Interactive Google Map */}
        <div className="relative h-[380px] w-full overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--sage)] sm:h-[440px] lg:w-[520px] lg:shrink-0">
          <iframe
            key={mapEmbedUrl}
            title={`Google Maps — ${activeConfig.name}`}
            src={mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />

          {/* Bottom-left suburb indicator pill */}
          <div className="pointer-events-none absolute bottom-[16px] left-[16px] z-10 rounded-full bg-[var(--sand)]/95 px-[14px] py-[8px] shadow-sm backdrop-blur-xs">
            <p className="font-dm-sans text-[14px] font-medium leading-[22px] text-[var(--ink)]">
              {selectedSuburb !== "All suburbs"
                ? `${selectedSuburb} · Melbourne North-East`
                : "Diamond Valley & Metropolitan Melbourne"}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
