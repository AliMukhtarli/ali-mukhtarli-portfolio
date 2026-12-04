import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { hero, personal } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${personal.name} | Junior Software Developer`,
  description: hero.summary,
  authors: [{ name: personal.name }],
  openGraph: {
    title: `${personal.name} | Junior Software Developer`,
    description: hero.summary,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${personal.name} | Junior Software Developer`,
    description: hero.summary,
  },
  verification: {
    google: "9KFpd8lsFopSO6ZbLOyVVTsiclkxg1S-rVvFakh-o8Q",
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
