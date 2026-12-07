"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  getArticlesByBrand,
  getArticleHref,
  type BrandKey,
} from "@/data/news";
import { TextReveal } from "@/components/interior/text-reveal";
import { TactileButton, TactileLink } from "@/components/TactileLink";

const BRAND_CONFIG: Record<
  BrandKey,
  {
    eyebrow: string;
    heading: string;
    viewAllHref: string;
    accentText: string;
    arrowIcon: string;
  }
> = {
  pruning: {
    eyebrow: "News & guides",
    heading: "Straight advice for Melbourne tree owners.",
    viewAllHref: "/news",
    accentText: "text-[var(--eucalypt)]",
    arrowIcon: "/assets/icon-arrow-eucalypt.svg",
  },
  "home-trees": {
    eyebrow: "Garden & hedge guides",
    heading: "Tips for sharper hedges and tidy small trees.",
    viewAllHref: "/home-trees/news",
    accentText: "text-[var(--eucalypt)]",
    arrowIcon: "/assets/home-trees/icon-arrow-eucalypt.svg",
  },
  "arborist-reports": {
    eyebrow: "Permit & report guides",
    heading: "Plain-English guides to Melbourne council permits.",
    viewAllHref: "/arborist-reports/news",
    accentText: "text-[var(--reports-blue)]",
    arrowIcon: "/assets/arborist-reports/icon-arrow-blue.svg",
  },
};

export default function NewsSection({ brand }: { brand: BrandKey }) {
  const config = BRAND_CONFIG[brand];
  const articles = getArticlesByBrand(brand);
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const firstCard = el.querySelector<HTMLElement>("[data-news-card]");
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: config.heading,
    itemListElement: articles.map((article, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: article.title,
      url: `https://prestige-pruning.vercel.app${getArticleHref(
        brand,
        article.slug
      )}`,
    })),
  };

  return (
    <section
      id="news"
      className="w-full bg-[var(--sand)] py-20 lg:py-[120px]"
      data-name="News and guides"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[64px] px-6 sm:px-10 lg:px-[120px]">
        {/* Header Row: Matching Recent Work layout */}
        <div className="flex w-full flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col items-start gap-[16px]">
            <p
              className={`font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] ${config.accentText}`}
            >
              {config.eyebrow}
            </p>
            <h2 className="max-w-[640px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text={config.heading} />
            </h2>
          </div>

          <TactileLink
            href={config.viewAllHref}
            className="inline-flex shrink-0 items-center rounded-[8px] border-[1.5px] border-[var(--ink)] px-[26px] py-[16px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--sand)]"
          >
            View all
          </TactileLink>
        </div>

        {/* Card Carousel with compact white circular nav buttons positioned OUTSIDE the cards */}
        <div className="relative w-full">
          {/* Left Nav Button (outside left edge, never overlapping cards on desktop) */}
          <div className="pointer-events-none absolute -left-3 top-1/2 z-20 -translate-y-1/2 sm:-left-11 lg:-left-[56px]">
            <TactileButton
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              className="pointer-events-auto inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] shadow-[0_6px_16px_-4px_rgba(23,32,26,0.18)] transition-all hover:border-[var(--ink)]/35 hover:shadow-[0_8px_20px_-4px_rgba(23,32,26,0.26)] disabled:pointer-events-none disabled:opacity-35"
            >
              <span className="sr-only">Previous articles</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12.5 4.5L7 10L12.5 15.5" />
              </svg>
            </TactileButton>
          </div>

          {/* Right Nav Button (outside right edge, never overlapping cards on desktop) */}
          <div className="pointer-events-none absolute -right-3 top-1/2 z-20 -translate-y-1/2 sm:-right-11 lg:-right-[56px]">
            <TactileButton
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              className="pointer-events-auto inline-flex h-[40px] w-[40px] cursor-pointer items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] shadow-[0_6px_16px_-4px_rgba(23,32,26,0.18)] transition-all hover:border-[var(--ink)]/35 hover:shadow-[0_8px_20px_-4px_rgba(23,32,26,0.26)] disabled:pointer-events-none disabled:opacity-35"
            >
              <span className="sr-only">Next articles</span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M7.5 4.5L13 10L7.5 15.5" />
              </svg>
            </TactileButton>
          </div>

          {/* Horizontal Scroll Track */}
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            className="flex w-full snap-x snap-mandatory gap-[24px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={getArticleHref(brand, article.slug)}
                data-news-card
                className="group flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-[16px] border border-[var(--line)] bg-white/45 transition-colors duration-300 hover:border-[var(--ink)]/25 hover:bg-white/65 sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
              >
                <div className="relative h-[260px] w-full overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-[18px] px-[28px] pb-[28px] pt-[24px]">
                  <div className="flex flex-col items-start gap-[10px]">
                    <p
                      className={`font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] whitespace-pre-wrap ${config.accentText}`}
                    >
                      {`${article.category}  ·  ${article.readTime}`}
                    </p>
                    <h3 className="font-dm-sans text-[19px] font-semibold leading-[28px] text-[var(--ink)] transition-colors group-hover:text-[var(--eucalypt)]">
                      {article.title}
                    </h3>
                  </div>

                  <span
                    className={`inline-flex items-center gap-[8px] font-dm-sans text-[15px] font-semibold leading-[20px] ${config.accentText}`}
                  >
                    <span>View more</span>
                    <img
                      src={config.arrowIcon}
                      alt=""
                      className="h-[16px] w-[16px] shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
