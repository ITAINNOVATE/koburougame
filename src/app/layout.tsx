import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/layout/AppShell";
import { Providers } from "@/components/providers/Providers";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "https://koburougame.vercel.app"
  ),
  title: "KOBUROU GAME — La ville se découvre. Le savoir se joue.",
  description:
    "Plateforme ludique de découverte, de culture et de compétition de Parakou. Quiz, missions d'exploration géolocalisées, photos mystères et duels multijoueurs par Explore Parakou.",
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/icons/icon-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512x512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: "/icons/icon-192x192.png",
  },
  openGraph: {
    title: "KOBUROU GAME — La ville se découvre. Le savoir se joue.",
    description:
      "Plateforme ludique de découverte, de culture et de compétition de Parakou portée par Explore Parakou.",
    type: "website",
    locale: "fr_BJ",
    siteName: "KOBUROU GAME",
    images: [
      {
        url: "/images/logos/koburou-logo-bg.png",
        width: 1200,
        height: 400,
        alt: "KOBUROU GAME by Explore Parakou",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "KOBUROU GAME — Explore Parakou",
    description: "La ville se découvre. Le savoir se joue.",
    images: ["/images/logos/koburou-logo-bg.png"],
  },
  keywords: [
    "Parakou",
    "Bénin",
    "Koburou Game",
    "Explore Parakou",
    "Quiz Parakou",
    "Culture Borgou",
    "Jeux Bénin",
  ],
  authors: [{ name: "Explore Parakou" }],
};

export const viewport: Viewport = {
  themeColor: "#064E3B",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="flex flex-col min-h-[100dvh] bg-koburou-sand-50 text-koburou-dark-900 selection:bg-koburou-gold-300 selection:text-koburou-green-950">
        <Providers>
          <AppShell>{children}</AppShell>
        </Providers>
      </body>
    </html>
  );
}
