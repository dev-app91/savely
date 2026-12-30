import type { Metadata, Viewport } from "next";
import "./globals.css";
import { PwaRegistrar } from "@/components/pwa-registrar";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "SAVELY — Tes abonnements, achats et garanties sous contrôle", template: "%s · SAVELY" },
  description: "SAVELY réunit tes abonnements, achats, tickets, factures, garanties et dates de retour dans une seule application claire, avec alertes et analyse IA de tes documents.",
  applicationName: "SAVELY",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "SAVELY", statusBarStyle: "black-translucent" },
  icons: { icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }, { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" }], apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }] },
  formatDetection: { telephone: false },
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "fr_FR", url: "/", siteName: "SAVELY", title: "SAVELY — Tes abonnements, achats et garanties sous contrôle", description: "Abonnements, achats, tickets, factures, garanties et dates de retour réunis dans une seule application claire, privée et pensée pour ton téléphone." },
  twitter: { card: "summary", title: "SAVELY — Tes dépenses sous contrôle", description: "Abonnements, achats, garanties et économies dans une seule application claire." }
};

export const viewport: Viewport = {
  themeColor: "#05070A",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className="dark">
      <body className="bg-night font-sans text-slate-100 antialiased">
        {children}
        <PwaRegistrar />
      </body>
    </html>
  );
}
