import type { Metadata, Viewport } from "next";
import { PwaProvider } from "@/pwa/context";

export const metadata: Metadata = {
  title: "Prestige Hub — Multi-Business Workspace PWA",
  description:
    "Mobile operations PWA for Prestige Pruning, Prestige Home Trees, and Prestige Arborist Reports. Manage daily tasks, unified inbox, synced calendar, contracts, staff, and tickets.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Prestige Hub",
  },
  icons: {
    icon: [
      { url: "/pwa/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/pwa/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/pwa/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
  themeColor: "#f6f5f0",
};

export default function PwaRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PwaProvider>{children}</PwaProvider>;
}
