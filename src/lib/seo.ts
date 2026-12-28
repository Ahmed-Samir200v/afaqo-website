import type { Metadata } from "next";

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://afaqo.tech").replace(/\/$/, "");
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export interface SocialImage {
  url: string;
  width: number;
  height: number;
  alt: string;
}

/**
 * Lightweight share images (JPEG, resized from approved masters without cropping).
 * WhatsApp and LinkedIn previews fail or time out on the multi-megabyte originals.
 */
export const socialImages = {
  afaqo: { url: "/images/social/afaqo.jpg", width: 1200, height: 675, alt: "An engineer at a control console viewing an industrial facility that turns into a digital 3D model" },
  services: { url: "/images/social/services.jpg", width: 1200, height: 675, alt: "A person using a headset beside spatial displays of industrial environments" },
  simulxr: { url: "/images/social/simulxr.jpg", width: 1200, height: 675, alt: "SIMULXR industrial simulation and immersive workforce training" },
  simulationTraining: { url: "/images/social/simulation-training.jpg", width: 1200, height: 675, alt: "Industrial facility in an interactive training environment" },
  oilyWaterTreatment: { url: "/images/social/oily-water-treatment.jpg", width: 1200, height: 675, alt: "Oily Water Treatment facility visualization" },
  taf35: { url: "/images/social/taf35.jpg", width: 1200, height: 675, alt: "TAF35 technical equipment training simulation" },
  nakhalFort: { url: "/images/social/nakhal-fort.jpg", width: 1200, height: 675, alt: "Digital reconstruction of Nakhal Fort in Oman" },
  remalPark: { url: "/images/social/remal-park.jpg", width: 1200, height: 896, alt: "Remal Park architectural visualization" },
} satisfies Record<string, SocialImage>;

/**
 * Builds complete page metadata. A page-level `openGraph` or `twitter` object replaces the root
 * layout's object instead of merging with it, so every page must carry its own image.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = socialImages.afaqo,
}: {
  title: string;
  description: string;
  path: string;
  image?: SocialImage;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: "AFAQO", locale: "en_US", title, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}

type JsonLdNode = Record<string, unknown>;

export function breadcrumbNode(trail: { name: string; path: string }[]): JsonLdNode {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${SITE_URL}${path}`,
    })),
  };
}

export function webPageNode({ type = "WebPage", name, description, path }: {
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  name: string;
  description: string;
  path: string;
}): JsonLdNode {
  const url = `${SITE_URL}${path}`;
  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
  };
}

/** Only properties already published on the site. No address, founding date, ratings or client data. */
export const siteGraph: JsonLdNode[] = [
  {
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "AFAQO",
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/brand/afaqo-logo-dark.svg`,
    description:
      "AFAQO creates immersive digital experiences through experience design, interactive 3D and real-time technology.",
    email: "info@afaqo.tech",
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: "info@afaqo.tech",
      url: `${SITE_URL}/contact/`,
    },
    sameAs: [
      "https://www.linkedin.com/company/afaqotech",
      "https://www.facebook.com/profile.php?id=61595320057324",
      "https://www.youtube.com/@AFAQO-TECH",
    ],
    knowsAbout: [
      "Extended reality",
      "Virtual reality training",
      "Interactive 3D",
      "Real-time 3D production",
      "Industrial simulation and immersive training",
    ],
    brand: { "@type": "Brand", "@id": `${SITE_URL}/simulxr/#brand`, name: "SIMULXR", url: `${SITE_URL}/simulxr/` },
  },
  {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: "AFAQO",
    url: `${SITE_URL}/`,
    inLanguage: "en",
    publisher: { "@id": ORGANIZATION_ID },
  },
];
