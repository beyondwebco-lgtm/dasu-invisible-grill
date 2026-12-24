import type { Metadata } from "next";
import { SITE_CONFIG } from "@/data/site-config";

interface BuildPageMetadataOptions {
  title: string;
  description: string;
  path: string;
  ogImage?: string;
}

export function buildPageMetadata({
  title,
  description,
  path,
  ogImage = "/images/hero-invisible-grills.webp",
}: BuildPageMetadataOptions): Metadata {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${SITE_CONFIG.siteUrl}${normalizedPath}`;

  return {
    title,
    description,
    keywords: [...SITE_CONFIG.seo.keywords],
    // Add canonical URLs once the final production domain is confirmed.
    ...(SITE_CONFIG.canonicalConfirmed
      ? {
          alternates: {
            canonical: canonicalUrl,
          },
        }
      : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_CONFIG.companyName,
      title,
      description,
      url: canonicalUrl,
      images: [
        {
          url: ogImage,
          width: 1600,
          height: 900,
          alt: `${SITE_CONFIG.fullTitleName} — ${title}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: SITE_CONFIG.companyName,
    description: SITE_CONFIG.seo.defaultDescription,
    telephone: SITE_CONFIG.phoneRaw,
    url: SITE_CONFIG.siteUrl,
    logo: `${SITE_CONFIG.siteUrl}/images/logo.png`,
    image: `${SITE_CONFIG.siteUrl}/images/hero-invisible-grills.webp`,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.address.streetAddress,
      addressLocality: SITE_CONFIG.address.addressLocality,
      addressRegion: SITE_CONFIG.address.addressRegion,
      postalCode: SITE_CONFIG.address.postalCode,
      addressCountry: SITE_CONFIG.address.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE_CONFIG.coordinates.lat,
      longitude: SITE_CONFIG.coordinates.lng,
    },
    hasMap: SITE_CONFIG.googleMapsUrl,
    areaServed: [
      {
        "@type": "City",
        name: SITE_CONFIG.city,
      },
      {
        "@type": "GeoCircle",
        geoMidpoint: {
          "@type": "GeoCoordinates",
          latitude: SITE_CONFIG.coordinates.lat,
          longitude: SITE_CONFIG.coordinates.lng,
        },
        geoRadius: String(SITE_CONFIG.serviceCoverage.radiusMeters),
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Home Protection Solutions",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Invisible Grill Solutions",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Pigeon Control Solutions",
          },
        },
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Mosquito Protection Solutions",
          },
        },
      ],
    },
  };
}
