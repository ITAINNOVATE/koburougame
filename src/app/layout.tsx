import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { MobileNav } from "@/components/layout/MobileNav";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/providers/Providers";

export const metadata: Metadata = {
  title: "KOBUROU GAME — La ville se découvre. Le savoir se joue.",
  description:
    "Plateforme ludique de découverte, de culture et de compétition de Parakou. Quiz, missions d'exploration géolocalisées, photos mystères et duels multijoueurs par Explore Parakou.",
  manifest: "/manifest.json",
  icons: {
    icon: "/favicon.ico",
    apple: "/icons/icon-192x192.png",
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
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body className="flex flex-col min-h-screen bg-koburou-sand-50 text-koburou-dark-900 selection:bg-koburou-gold-300 selection:text-koburou-green-950">
        <Providers>
          <Navbar />
          <main className="flex-1 pb-16 lg:pb-0">{children}</main>
          <Footer />
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
