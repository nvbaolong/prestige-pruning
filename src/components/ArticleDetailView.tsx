import Link from "next/link";
import Header from "@/components/Header";
import HomeTreesHeader from "@/components/home-trees/HomeTreesHeader";
import ReportsHeader from "@/components/arborist-reports/ReportsHeader";
import FloatingCallButton from "@/components/FloatingCallButton";
import { TactileLink } from "@/components/TactileLink";
import {
  getArticlesByBrand,
  getArticleHref,
  type BrandKey,
  type NewsArticle,
} from "@/data/news";

const SITE_META: Record<
  BrandKey,
  {
    name: string;
    homeHref: string;
    accentText: string;
    pillBg: string;
    takeawayBorder: string;
    ctaBoxBg: string;
    ctaBtnClass: string;
    arrowIcon: string;
    callVariant: "leaf" | "sun" | "reports";
  }
> = {
  pruning: {
    name: "Prestige Pruning",
    homeHref: "/",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    takeawayBorder: "border-[var(--eucalypt)]",
    ctaBoxBg: "bg-[var(--forest)]",
    ctaBtnClass: "bg-[var(--leaf)] text-[var(--ink)]",
    arrowIcon: "/assets/icon-arrow.svg",
    callVariant: "leaf",
  },
  "home-trees": {
    name: "Prestige Home Trees",
    homeHref: "/home-trees",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    takeawayBorder: "border-[var(--eucalypt)]",
    ctaBoxBg: "bg-[var(--forest)]",
    ctaBtnClass: "bg-[var(--hedges-sun)] text-[var(--forest)]",
    arrowIcon: "/assets/home-trees/icon-arrow-dark.svg",
    callVariant: "sun",
  },
  "arborist-reports": {
    name: "Prestige Arborist Reports",
    homeHref: "/arborist-reports",
    accentText: "text-[var(--reports-blue)]",
    pillBg: "bg-[var(--reports-mist)] text-[var(--reports-blue)]",
    takeawayBorder: "border-[var(--reports-blue)]",
    ctaBoxBg: "bg-[var(--reports-blue)]",
    ctaBtnClass: "bg-[var(--reports-sky)] text-[var(--forest)]",
    arrowIcon: "/assets/arborist-reports/icon-arrow-dark.svg",
    callVariant: "reports",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AU", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function ArticleDetailView({
  article,
}: {
  article: NewsArticle;
}) {
  const site = SITE_META[article.brand];
  const related = getArticlesByBrand(article.brand).filter(
    (a) => a.slug !== article.slug
  );

  const canonicalUrl = `https://prestige-pruning.vercel.app${getArticleHref(
    article.brand,
    article.slug
  )}`;

  // SEO + GEO Structured Data (Article + FAQPage)
  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    image: `https://prestige-pruning.vercel.app${article.image}`,
    datePublished: article.publishedAt,
    dateModified: article.publishedAt,
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: site.name,
      url: `https://prestige-pruning.vercel.app${site.homeHref}`,
    },
    publisher: {
      "@type": "Organization",
      name: "Prestige Pruning Tree Management Pty Ltd",
      url: "https://prestige-pruning.vercel.app",
    },
    about: {
      "@type": "Place",
      name: article.locationFocus,
    },
  };

  const faqLd =
    article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="flex min-h-screen w-full flex-col bg-[var(--sand)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      {article.brand === "pruning" && <Header />}
      {article.brand === "home-trees" && <HomeTreesHeader />}
      {article.brand === "arborist-reports" && <ReportsHeader />}

      <main className="w-full flex-1">
        <article className="mx-auto flex w-full max-w-[920px] flex-col gap-10 px-6 py-14 sm:px-10 lg:py-20">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 font-dm-sans text-[14px] text-[var(--slate)]"
          >
            <Link
              href={site.homeHref}
              className="transition-colors hover:text-[var(--ink)]"
            >
              {site.name}
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`${site.homeHref}#news`}
              className="transition-colors hover:text-[var(--ink)]"
            >
              Guides
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--ink)]">{article.category}</span>
          </nav>

          {/* Header */}
          <header className="flex flex-col items-start gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-3.5 py-1 font-dm-sans text-[12px] font-semibold uppercase tracking-[1px] ${site.pillBg}`}
              >
                {article.category}
              </span>
              <span className="font-dm-sans text-[14px] text-[var(--slate)]">
                {formatDate(article.publishedAt)} · {article.readTime} ·{" "}
                {article.locationFocus}
              </span>
            </div>

            <h1 className="font-outfit text-[34px] font-semibold leading-[42px] tracking-[-0.6px] text-[var(--ink)] sm:text-[48px] sm:leading-[56px] sm:tracking-[-0.9px]">
              {article.title}
            </h1>

            <p className="font-dm-sans text-[19px] font-normal leading-[31px] text-[var(--slate)] sm:text-[21px] sm:leading-[33px]">
              {article.excerpt}
            </p>
          </header>

          {/* Hero Image */}
          <div className="relative h-[280px] w-full overflow-hidden rounded-[20px] sm:h-[420px]">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="h-full w-full object-cover"
            />
          </div>

          {/* GEO Direct-Answer Key Takeaway Box */}
          <aside
            aria-label="Key takeaway"
            className={`rounded-[16px] border-l-4 ${site.takeawayBorder} bg-[var(--sand-deep)] p-6 sm:p-8`}
          >
            <p
              className={`mb-2 font-dm-sans text-[12px] font-semibold uppercase tracking-[1.17px] ${site.accentText}`}
            >
              Key takeaway
            </p>
            <p className="font-dm-sans text-[17px] font-medium leading-[28px] text-[var(--ink)]">
              {article.keyTakeaway}
            </p>
          </aside>

          {/* Body Sections */}
          <div className="flex flex-col gap-10">
            {article.sections.map((section) => (
              <section key={section.heading} className="flex flex-col gap-4">
                <h2 className="font-outfit text-[26px] font-semibold leading-[34px] tracking-[-0.3px] text-[var(--ink)] sm:text-[30px] sm:leading-[38px]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="font-dm-sans text-[17px] font-normal leading-[29px] text-[var(--ink)]/90"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-1 flex flex-col gap-3 rounded-[14px] border border-[var(--line)] bg-[var(--sand-deep)]/65 p-6">
                    {section.bullets.map((b) => (
                      <li
                        key={b}
                        className="flex items-start gap-3 font-dm-sans text-[16px] leading-[26px] text-[var(--ink)]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--eucalypt)]"
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Article FAQ Section */}
          {article.faqs.length > 0 && (
            <section className="flex flex-col gap-5 border-t border-[var(--line)] pt-10">
              <h2 className="font-outfit text-[26px] font-semibold leading-[34px] text-[var(--ink)]">
                Common questions
              </h2>
              <div className="flex flex-col gap-4">
                {article.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-[14px] border border-[var(--line)] bg-[var(--sand-deep)] p-6"
                  >
                    <h3 className="font-dm-sans text-[18px] font-semibold leading-[26px] text-[var(--ink)]">
                      {faq.question}
                    </h3>
                    <p className="mt-2 font-dm-sans text-[16px] font-normal leading-[26px] text-[var(--slate)]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Contextual Conversion CTA Banner */}
          <section
            className={`flex flex-col items-start gap-5 rounded-[20px] ${site.ctaBoxBg} p-8 sm:p-10`}
          >
            <h2 className="font-outfit text-[28px] font-semibold leading-[36px] tracking-[-0.3px] text-[var(--sand-on-dark)] sm:text-[34px] sm:leading-[42px]">
              {article.ctaHeading}
            </h2>
            <p className="max-w-[640px] font-dm-sans text-[18px] font-normal leading-[29px] text-[rgba(243,239,228,0.86)]">
              {article.ctaBody}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <TactileLink
                href={article.ctaHref}
                className={`inline-flex items-center gap-[10px] rounded-[8px] px-[24px] py-[15px] font-dm-sans text-[16px] font-semibold leading-[20px] transition-all hover:brightness-95 ${site.ctaBtnClass}`}
              >
                <span>{article.ctaLabel}</span>
                <img
                  src={site.arrowIcon}
                  alt=""
                  className="h-[18px] w-[18px] shrink-0"
                />
              </TactileLink>
              <a
                href="tel:0439866225"
                className="inline-flex items-center rounded-[8px] border-[1.5px] border-[var(--sand-on-dark)] px-[22px] py-[15px] font-dm-sans text-[16px] font-semibold leading-[20px] text-[var(--sand-on-dark)] transition-colors hover:bg-white/10"
              >
                Call 0439 866 225
              </a>
            </div>
          </section>

          {/* More Guides on this Site */}
          <section className="flex flex-col gap-5 border-t border-[var(--line)] pt-10">
            <div className="flex items-center justify-between">
              <h2 className="font-outfit text-[24px] font-semibold leading-[32px] text-[var(--ink)]">
                More from {site.name}
              </h2>
              <Link
                href={site.homeHref}
                className={`font-dm-sans text-[15px] font-semibold ${site.accentText} hover:underline`}
              >
                Back to home
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={getArticleHref(article.brand, item.slug)}
                  className="group flex flex-col gap-2 rounded-[14px] border border-[var(--line)] bg-[var(--sand-deep)] p-5 transition-colors hover:border-[var(--ink)]/30"
                >
                  <span className="font-dm-sans text-[12px] font-semibold uppercase tracking-[0.9px] text-[var(--slate)]">
                    {item.category} · {item.readTime}
                  </span>
                  <span className="font-outfit text-[18px] font-semibold leading-[25px] text-[var(--ink)] group-hover:text-[var(--eucalypt)]">
                    {item.title}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </main>

      <footer className="w-full border-t border-[var(--line)] bg-[var(--ink)] py-8">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-6 font-dm-sans text-[14px] text-[rgba(243,239,228,0.7)] sm:flex-row sm:items-center sm:px-10 lg:px-[120px]">
          <p>© 2026 {site.name}. Part of the Prestige group.</p>
          <div className="flex flex-wrap gap-6">
            <Link href="/" className="hover:text-[var(--sand-on-dark)]">
              Prestige Pruning
            </Link>
            <Link
              href="/home-trees"
              className="hover:text-[var(--sand-on-dark)]"
            >
              Prestige Home Trees
            </Link>
            <Link
              href="/arborist-reports"
              className="hover:text-[var(--sand-on-dark)]"
            >
              Prestige Arborist Reports
            </Link>
          </div>
        </div>
      </footer>

      <FloatingCallButton variant={site.callVariant} />
    </div>
  );
}
