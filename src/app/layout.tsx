import type { Metadata } from "next";
import localFont from "next/font/local";
import { SITE_URL, siteGraph, socialImages } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import "./globals.css";

const manrope = localFont({
  src: "./fonts/Manrope.woff2",
  variable: "--font-manrope",
  weight: "300 600",
  display: "swap",
});

const inter = localFont({
  src: "./fonts/Inter.woff2",
  variable: "--font-inter",
  weight: "400 500",
  display: "swap",
});

const ibmPlexArabic = localFont({
  src: [
    { path: "./fonts/IBMPlexSansArabic-Regular.woff2", weight: "400" },
    { path: "./fonts/IBMPlexSansArabic-Medium.woff2", weight: "500" },
    { path: "./fonts/IBMPlexSansArabic-SemiBold.woff2", weight: "600" },
  ],
  variable: "--font-ibm-plex-arabic",
  display: "swap",
  // Arabic text appears on few routes; the browser fetches it on demand.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "AFAQO — Immersive Digital Transformation",
  description: "Next-generation digital transformation and immersive solutions.",
  openGraph: {
    title: "AFAQO — Creative Technology Company",
    description: "We turn complex ideas into immersive experiences.",
    siteName: "AFAQO",
    locale: "en_US",
    type: "website",
    url: SITE_URL,
    images: [socialImages.afaqo],
  },
  twitter: {
    card: "summary_large_image",
    title: "AFAQO — Immersive Digital Transformation",
    description: "Next-generation digital transformation and immersive solutions.",
    images: [socialImages.afaqo.url],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      data-force-motion="true"
      className={`${manrope.variable} ${inter.variable} ${ibmPlexArabic.variable}`}
    >
      <body suppressHydrationWarning>
        <JsonLd graph={siteGraph} />
        {children}
      </body>
    </html>
  );
}
