"use client";

import { useState } from "react";
import { TactileLink } from "@/components/TactileLink";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Plans", href: "#plans" },
  { label: "Areas", href: "#faq" },
  { label: "Join the network", href: "#join-network" },
];

export default function HomeTreesHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-40 w-full border-b border-[var(--line)] bg-[var(--sand)]">
      <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-[20px] sm:px-10 lg:px-[120px]">
        {/* Logo / Horizontal */}
        <a
          href="#top"
          className="flex shrink-0 items-center gap-[10.12px] focus:outline-none"
          aria-label="Prestige Home Trees Home"
        >
          <div className="relative h-[46px] w-[64.763px] shrink-0">
            <img
              src="/assets/home-trees/logo-mark.svg"
              alt="Prestige Home Trees logo"
              className="block h-[46px] w-[64.763px]"
            />
          </div>
          <div className="flex shrink-0 flex-col items-start gap-[2.76px] whitespace-nowrap">
            <p className="font-outfit text-[16.421px] leading-none tracking-[0.4926px] text-[var(--ink)]">
              <span className="font-bold">PRESTIGE</span>
              <span className="font-light"> HOME TREES</span>
            </p>
            <p className="font-dm-sans text-[6.9px] font-semibold uppercase leading-none tracking-[1.242px] text-[var(--eucalypt)]">
              Pruning, hedges and small tree work
            </p>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-[32px] font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--ink)] xl:flex"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap transition-colors hover:text-[var(--eucalypt)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Action (no call/phone in header, moved to floating sticky CTA) */}
        <div className="hidden items-center lg:flex">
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
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border border-[var(--line)] bg-[var(--sand-deep)] text-[var(--ink)] xl:hidden"
        >
          <span className="sr-only">Menu</span>
          {mobileOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M3 6H17M3 10H17M3 14H17"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--line)] bg-[var(--sand)] px-6 py-5 xl:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1.5 font-dm-sans text-[17px] font-medium text-[var(--ink)] hover:text-[var(--eucalypt)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-5 flex flex-col gap-3 border-t border-[var(--line)] pt-5 lg:hidden">
            <TactileLink
              href="#quote-form"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-[10px] rounded-[8px] bg-[var(--hedges-sun)] px-[24px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--forest)]"
            >
              <span>Get a price</span>
              <img
                src="/assets/home-trees/icon-arrow-dark.svg"
                alt=""
                className="h-[18px] w-[18px] shrink-0"
              />
            </TactileLink>
          </div>
        </div>
      )}
    </header>
  );
}
