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
    pillBg: string;
    arrowIcon: string;
  }
> = {
  pruning: {
    eyebrow: "News & guides",
    heading: "Straight advice for Melbourne tree owners.",
    viewAllHref: "/news",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    arrowIcon: "/assets/icon-arrow-eucalypt.svg",
  },
  "home-trees": {
    eyebrow: "Garden & hedge guides",
    heading: "Tips for sharper hedges and tidy small trees.",
    viewAllHref: "/home-trees/news",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    arrowIcon: "/assets/home-trees/icon-arrow-eucalypt.svg",
  },
  "arborist-reports": {
    eyebrow: "Permit & report guides",
    heading: "Plain-English guides to Melbourne council permits.",
    viewAllHref: "/arborist-reports/news",
    accentText: "text-[var(--reports-blue)]",
    pillBg: "bg-[var(--reports-mist)] text-[var(--reports-blue)]",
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
      className="w-full bg-[var(--sand)] py-20 lg:py-[112px]"
      data-name="News and guides"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[44px] px-6 sm:px-10 lg:px-[120px]">
        {/* Header Row: Title + Left/Right Nav + View All */}
        <div className="flex w-full flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div className="flex flex-col items-start gap-[14px]">
            <p
              className={`font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] ${config.accentText}`}
            >
              {config.eyebrow}
            </p>
            <h2 className="max-w-[620px] font-outfit text-[36px] font-semibold leading-[44px] tracking-[-0.69px] text-[var(--ink)] sm:text-[46px] sm:leading-[54px]">
              <TextReveal text={config.heading} />
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-[12px]">
            <TactileButton
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              className="inline-flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[var(--ink)]/25 bg-[var(--sand-deep)] text-[var(--ink)] transition-colors hover:border-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--ink)]/25"
            >
              <span className="sr-only">Previous articles</span>
              <svg
                width="18"
                height="18"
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
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              className="inline-flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-[8px] border-[1.5px] border-[var(--ink)]/25 bg-[var(--sand-deep)] text-[var(--ink)] transition-colors hover:border-[var(--ink)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[var(--ink)]/25"
            >
              <span className="sr-only">Next articles</span>
              <svg
                width="18"
                height="18"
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

            <TactileLink
              href={config.viewAllHref}
              className="inline-flex h-[48px] shrink-0 items-center rounded-[8px] border-[1.5px] border-[var(--ink)] px-[22px] font-dm-sans text-[15px] font-semibold leading-[20px] text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--sand)]"
            >
              View all
            </TactileLink>
          </div>
        </div>

        {/* Horizontal Card Carousel */}
        <div
          ref={trackRef}
          onScroll={updateScrollState}
          className="flex w-full snap-x snap-mandatory gap-[24px] overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {articles.map((article) => (
            <article
              key={article.slug}
              data-news-card
              className="flex w-[86%] shrink-0 snap-start flex-col overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--sand-deep)] sm:w-[calc((100%-24px)/2)] lg:w-[calc((100%-48px)/3)]"
            >
              <div className="relative h-[210px] w-full overflow-hidden">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between gap-5 p-6">
                <div className="flex flex-col items-start gap-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`rounded-full px-3 py-0.5 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.85px] ${config.pillBg}`}
                    >
                      {article.category}
                    </span>
                    <span className="font-dm-sans text-[13px] text-[var(--slate)]">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="font-outfit text-[21px] font-semibold leading-[28px] tracking-[-0.2px] text-[var(--ink)]">
                    {article.title}
                  </h3>

                  <p className="line-clamp-3 font-dm-sans text-[15px] font-normal leading-[24px] text-[var(--slate)]">
                    {article.excerpt}
                  </p>
                </div>

                <Link
                  href={getArticleHref(brand, article.slug)}
                  className={`group inline-flex items-center gap-[8px] font-dm-sans text-[15px] font-semibold leading-[20px] ${config.accentText}`}
                >
                  <span>Read article</span>
                  <img
                    src={config.arrowIcon}
                    alt=""
                    className="h-[16px] w-[16px] shrink-0 transition-transform group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
