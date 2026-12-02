import type { Metadata } from "next";
import { DM_Sans, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Prestige Pruning — Tree Management | Melbourne's North-East Arborists",
  description:
    "Qualified arborists for Melbourne's north-east. We prune, remove and manage trees to an arborist's report or our own assessment, with our own crews and machinery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${dmSans.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[var(--sand)] text-[var(--ink)] font-sans selection:bg-[var(--leaf)] selection:text-[var(--ink)]">
        {children}
      </body>
    </html>
  );
}
