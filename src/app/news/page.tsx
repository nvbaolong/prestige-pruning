import type { Metadata } from "next";
import NewsIndexView from "@/components/NewsIndexView";

export const metadata: Metadata = {
  title: "News & Tree Guides | Prestige Pruning Melbourne",
  description:
    "Practical guides on AS 4373 pruning, storm-damaged trees, habitat hollows and council rules across Melbourne's north-east.",
};

export default function PruningNewsIndexPage() {
  return <NewsIndexView brand="pruning" />;
}
