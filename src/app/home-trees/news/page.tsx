import type { Metadata } from "next";
import NewsIndexView from "@/components/NewsIndexView";

export const metadata: Metadata = {
  title: "Garden & Hedge Guides | Prestige Home Trees Melbourne",
  description:
    "Seasonal hedge trimming timing, pricing guides and small tree pruning advice for Melbourne homeowners.",
};

export default function HomeTreesNewsIndexPage() {
  return <NewsIndexView brand="home-trees" />;
}
