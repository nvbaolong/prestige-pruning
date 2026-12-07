import type { Metadata } from "next";
import NewsIndexView from "@/components/NewsIndexView";

export const metadata: Metadata = {
  title: "Permit & Report Guides | Prestige Arborist Reports Melbourne",
  description:
    "Step-by-step guides to Melbourne council tree permits, VPO/SLO overlays and AS 4970 building assessments.",
};

export default function ArboristReportsNewsIndexPage() {
  return <NewsIndexView brand="arborist-reports" />;
}
