import Link from "next/link";
import Header from "@/components/Header";
import HomeTreesHeader from "@/components/home-trees/HomeTreesHeader";
import ReportsHeader from "@/components/arborist-reports/ReportsHeader";
import FloatingCallButton from "@/components/FloatingCallButton";
import {
  getArticlesByBrand,
  getArticleHref,
  type BrandKey,
} from "@/data/news";

const META: Record<
  BrandKey,
  {
    name: string;
    homeHref: string;
    eyebrow: string;
    heading: string;
    lead: string;
    accentText: string;
    pillBg: string;
    arrowIcon: string;
    callVariant: "leaf" | "sun" | "reports";
  }
> = {
  pruning: {
    name: "Prestige Pruning",
    homeHref: "/",
    eyebrow: "News & tree guides",
    heading: "Straight advice for Melbourne tree owners.",
    lead: "Guides on Australian Standard AS 4373 pruning, storm safety, habitat hollows and council tree rules across Melbourne's north-east.",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    arrowIcon: "/assets/icon-arrow-eucalypt.svg",
    callVariant: "leaf",
  },
  "home-trees": {
    name: "Prestige Home Trees",
    homeHref: "/home-trees",
    eyebrow: "Garden & hedge guides",
    heading: "Tips for sharper hedges and tidy small trees.",
    lead: "Seasonal timing, pricing guides and practical advice for Melbourne residential hedges and small garden trees.",
    accentText: "text-[var(--eucalypt)]",
    pillBg: "bg-[var(--sage)] text-[var(--eucalypt)]",
    arrowIcon: "/assets/home-trees/icon-arrow-eucalypt.svg",
    callVariant: "sun",
  },
  "arborist-reports": {
    name: "Prestige Arborist Reports",
    homeHref: "/arborist-reports",
    eyebrow: "Permit & report guides",
    heading: "Plain-English guides to Melbourne council permits.",
    lead: "Step-by-step guides to tree removal permits, VPO/SLO overlays and AS 4970 building assessments across Melbourne councils.",
    accentText: "text-[var(--reports-blue)]",
    pillBg: "bg-[var(--reports-mist)] text-[var(--reports-blue)]",
    arrowIcon: "/assets/arborist-reports/icon-arrow-blue.svg",
    callVariant: "reports",
  },
};

export default function NewsIndexView({ brand }: { brand: BrandKey }) {
  const info = META[brand];
  const articles = getArticlesByBrand(brand);

  return (
    <div className="flex min-h-screen w-full flex-col bg-[var(--sand)]">
      {brand === "pruning" && <Header />}
      {brand === "home-trees" && <HomeTreesHeader />}
      {brand === "arborist-reports" && <ReportsHeader />}

      <main className="w-full flex-1">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-12 px-6 py-16 sm:px-10 lg:px-[120px] lg:py-24">
          <div className="flex flex-col items-start gap-4">
            <Link
              href={info.homeHref}
              className="font-dm-sans text-[14px] font-medium text-[var(--slate)] hover:text-[var(--ink)]"
            >
              ← Back to {info.name}
            </Link>
            <p
              className={`font-dm-sans text-[13px] font-semibold uppercase leading-[18px] tracking-[1.17px] ${info.accentText}`}
            >
              {info.eyebrow}
            </p>
            <h1 className="max-w-[740px] font-outfit text-[40px] font-semibold leading-[48px] tracking-[-0.8px] text-[var(--ink)] sm:text-[52px] sm:leading-[60px]">
              {info.heading}
            </h1>
            <p className="max-w-[640px] font-dm-sans text-[19px] font-normal leading-[30px] text-[var(--slate)]">
              {info.lead}
            </p>
          </div>

          <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <article
                key={article.slug}
                className="flex flex-col overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--sand-deep)]"
              >
                <div className="relative h-[220px] w-full overflow-hidden">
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
                        className={`rounded-full px-3 py-0.5 font-dm-sans text-[11px] font-semibold uppercase tracking-[0.85px] ${info.pillBg}`}
                      >
                        {article.category}
                      </span>
                      <span className="font-dm-sans text-[13px] text-[var(--slate)]">
                        {article.readTime}
                      </span>
                    </div>
                    <h2 className="font-outfit text-[22px] font-semibold leading-[29px] tracking-[-0.2px] text-[var(--ink)]">
                      {article.title}
                    </h2>
                    <p className="font-dm-sans text-[15px] font-normal leading-[24px] text-[var(--slate)]">
                      {article.excerpt}
                    </p>
                  </div>

                  <Link
                    href={getArticleHref(brand, article.slug)}
                    className={`group inline-flex items-center gap-[8px] font-dm-sans text-[15px] font-semibold leading-[20px] ${info.accentText}`}
                  >
                    <span>Read article</span>
                    <img
                      src={info.arrowIcon}
                      alt=""
                      className="h-[16px] w-[16px] shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </main>

      <footer className="w-full border-t border-[var(--line)] bg-[var(--ink)] py-8">
        <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-4 px-6 font-dm-sans text-[14px] text-[rgba(243,239,228,0.7)] sm:flex-row sm:items-center sm:px-10 lg:px-[120px]">
          <p>© 2026 {info.name}. Part of the Prestige group.</p>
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

      <FloatingCallButton variant={info.callVariant} />
    </div>
  );
}
