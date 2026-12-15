import type { Metadata } from "next";

export const siteUrl = "https://goattechllc.com";
const siteName = "The GOAT Tech";
const defaultImage = "/logo.png";
const publicPages = {
  "/": {
    title: "Grand Rapids Business IT & VoIP | GOAT Tech",
    description: "G.O.A.T. Tech helps Grand Rapids businesses with IT support, cloud phones, networks, Wi-Fi, cabling, and commercial security. Speak with a local engineer.",
    image: "/images/home-goat.webp",
  },
  "/phones": {
    title: "Business VoIP Phone Systems in Grand Rapids | GOAT Comms",
    description: "Explore GOAT Comms hosted VoIP for Grand Rapids businesses. Talk to a local engineer about switching phone systems, desk phones, and calling apps.",
    image: "/images/phones-1200.webp",
  },
  "/business-it": {
    title: "Small Business IT Support in Grand Rapids | GOAT Tech",
    description: "Get practical business IT support in Greater Grand Rapids, including network and Wi-Fi projects, structured cabling, custom computers, and tech billing audits.",
    image: "/images/it-wifi.webp",
  },
  "/surveillance": {
    title: "Business Security Cameras & Access Control | GOAT Tech",
    description: "Plan commercial security camera and door access control projects in Greater Grand Rapids. Talk directly with G.O.A.T. Tech about your building.",
    image: "/images/surveillance-cameras.webp",
  },
  "/verticals": {
    title: "IT for Churches, Auto Shops & Offices | GOAT Tech",
    description: "Business IT, phones, networking, and security for churches, nonprofits, auto repair shops, and offices in Greater Grand Rapids.",
    image: "/images/verticals.webp",
  },
  "/flags": {
    title: "4 Red Flags in an IT Support Contract | GOAT Tech",
    description: "Compare IT support proposals with confidence. Learn how to spot bundled quotes, unnecessary recurring fees, and services you didn’t ask for.",
    image: "/images/flags-vs.webp",
  },
  "/contact": {
    title: "Contact GOAT Tech | Grand Rapids IT & VoIP",
    description: "Talk with a Grand Rapids engineer about business IT support, GOAT Comms phones, networking, or security. Call 616-528-8033 or request a quote.",
  },
} as const;

const utilityPages = {
  "/training": {
    title: "Team IT Training | GOAT Tech",
    description: "Ask G.O.A.T. Tech about practical IT training for your team.",
    image: "/images/training.webp",
  },
  "/newcomp": {
    title: "New Computer Setup Checklist | GOAT Tech",
    description: "A checklist to prepare for a new computer from G.O.A.T. Tech.",
    image: "/images/newcomp.webp",
  },
  "/details-matter": {
    title: "Details Matter Car Photography | GOAT Tech",
    description: "Details Matter car photography by G.O.A.T. Tech is coming soon.",
  },
} as const;

const pages = { ...publicPages, ...utilityPages };
type SitePath = keyof typeof pages;
export const sitemapPaths = Object.keys(publicPages) as Array<keyof typeof publicPages>;

export function pageMetadata(path: SitePath): Metadata {
  const { title, description } = pages[path];
  const page = pages[path];
  const image = "image" in page ? page.image : defaultImage;
  const url = new URL(path, siteUrl);
  return {
    title,
    description,
    alternates: { canonical: url },
    ...(path in utilityPages ? { robots: { index: false, follow: true } } : {}),
    openGraph: {
      title, description, url, type: "website", siteName,
      images: [{ url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: "G.O.A.T. Tech LLC",
  alternateName: siteName,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  telephone: "+1-616-528-8033",
  email: "info@goattechllc.com",
  sameAs: [
    "https://www.instagram.com/thegoattech",
    "https://www.facebook.com/thegoattech",
    "https://x.com/thegoattech",
  ],
};
