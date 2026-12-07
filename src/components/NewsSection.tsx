import Link from "next/link";
import {
  getArticlesByBrand,
  getArticleHref,
  type BrandKey,
} from "@/data/news";
import { TextReveal } from "@/components/interior/text-reveal";

const BRAND_CONFIG: Record<
  BrandKey,
  {
    eyebrow: string;
    heading: string;
    lead: string;
    sectionBg: string;
    cardBg: string;
    accentText: string;
    pillBg: string;
    arrowIcon: string;
  }
> = {
  pruning: {
    eyebrow: "News & tree guides",
    heading: "Straight advice for Melbourne tree owners.",
    lead: "Practical guides on Australian Standard pruning, storm safety, habitat hollows and council rules across Melbourne's north-east.",
    sectionBg: "bg-[var(--sand)]",
    cardBg: "bg-[var(--sand-deep)]",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    arrowIcon: "/assets/icon-arrow-eucalypt.svg",
  },
  "home-trees": {
    eyebrow: "Garden & hedge guides",
    heading: "Tips for sharper hedges and tidy small trees.",
    lead: "Seasonal timing, pricing factors and straight advice for Melbourne homeowners looking after hedges, screens and small garden trees.",
    sectionBg: "bg-[var(--sand)]",
    cardBg: "bg-[var(--sand-deep)]",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    arrowIcon: "/assets/home-trees/icon-arrow-eucalypt.svg",
  },
  "arborist-reports": {
    eyebrow: "Permit & report guides",
    heading: "Plain-English guides to Melbourne council permits.",
    lead: "How tree permits, VPO/SLO overlays and AS 4970 building assessments work across Melbourne councils—before you lodge.",
    sectionBg: "bg-[var(--sand)]",
    cardBg: "bg-[var(--sand-deep)]",
    accentText: "text-[var(--reports-blue)]",
    pillBg: "bg-[var(--reports-mist)] text-[var(--reports-blue)]",
    arrowIcon: "/assets/arborist-reports/icon-arrow-blue.svg",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function NewsSection({ brand }: { brand: BrandKey }) {
  const config = BRAND_CONFIG[brand];
  const articles = getArticlesByBrand(brand);
  const [featured, ...rest] = articles;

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
      className={`w-full ${config.sectionBg} py-20 lg:py-[112px]`}
      data-name="News and guides"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start gap-[48px] px-6 sm:px-10 lg:px-[120px]">
        {/* Section Heading */}
        <div className="flex w-full flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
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
          <p className="max-w-[460px] font-dm-sans text-[18px] font-normal leading-[29px] text-[var(--slate)] sm:text-[19px] sm:leading-[30px]">
            {config.lead}
          </p>
        </div>

        {/* Featured Lead Article */}
        {featured && (
          <Link
            href={getArticleHref(brand, featured.slug)}
            className={`group grid w-full grid-cols-1 overflow-hidden rounded-[20px] border border-[var(--line)] ${config.cardBg} transition-all duration-300 hover:border-[var(--ink)]/30 lg:grid-cols-12`}
          >
            <div className="relative h-[260px] w-full overflow-hidden sm:h-[320px] lg:col-span-5 lg:h-full">
              <img
                src={featured.image}
                alt={featured.imageAlt}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col justify-between gap-6 p-7 sm:p-10 lg:col-span-7">
              <div className="flex flex-col items-start gap-4">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 font-dm-sans text-[12px] font-semibold uppercase tracking-[0.9px] ${config.pillBg}`}
                  >
                    {featured.category}
                  </span>
                  <span className="font-dm-sans text-[14px] text-[var(--slate)]">
                    {formatDate(featured.publishedAt)} · {featured.readTime}
                  </span>
                </div>

                <h3 className="font-outfit text-[26px] font-semibold leading-[34px] tracking-[-0.3px] text-[var(--ink)] transition-colors group-hover:text-[var(--eucalypt)] sm:text-[32px] sm:leading-[40px]">
                  {featured.title}
                </h3>

                <p className="font-dm-sans text-[17px] font-normal leading-[28px] text-[var(--slate)]">
                  {featured.excerpt}
                </p>
              </div>

              <div
                className={`inline-flex items-center gap-[8px] font-dm-sans text-[16px] font-semibold leading-[20px] ${config.accentText}`}
              >
                <span>Read full guide</span>
                <img
                  src={config.arrowIcon}
                  alt=""
                  className="h-[18px] w-[18px] shrink-0 transition-transform group-hover:translate-x-1"
                />
              </div>
            </div>
          </Link>
        )}

        {/* Remaining 4 Articles Grid */}
        <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2">
          {rest.map((article) => (
            <Link
              key={article.slug}
              href={getArticleHref(brand, article.slug)}
              className={`group flex flex-col justify-between gap-5 rounded-[16px] border border-[var(--line)] ${config.cardBg} p-7 transition-all duration-300 hover:border-[var(--ink)]/30`}
            >
              <div className="flex flex-col items-start gap-3.5">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={`rounded-full px-3 py-1 font-dm-sans text-[12px] font-semibold uppercase tracking-[0.9px] ${config.pillBg}`}
                  >
                    {article.category}
                  </span>
                  <span className="font-dm-sans text-[13px] text-[var(--slate)]">
                    {formatDate(article.publishedAt)} · {article.readTime}
                  </span>
                </div>

                <h3 className="font-outfit text-[22px] font-semibold leading-[30px] tracking-[-0.22px] text-[var(--ink)] transition-colors group-hover:text-[var(--eucalypt)] sm:text-[24px] sm:leading-[32px]">
                  {article.title}
                </h3>

                <p className="font-dm-sans text-[16px] font-normal leading-[26px] text-[var(--slate)]">
                  {article.excerpt}
                </p>
              </div>

              <div
                className={`inline-flex items-center gap-[8px] font-dm-sans text-[15px] font-semibold leading-[20px] ${config.accentText}`}
              >
                <span>Read guide</span>
                <img
                  src={config.arrowIcon}
                  alt=""
                  className="h-[16px] w-[16px] shrink-0 transition-transform group-hover:translate-x-1"
                />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
