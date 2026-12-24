export const SITE_CONFIG = {
  companyName: "Dasu Invisible Grill",
  shortName: "Dasu",
  city: "Vijayawada",
  fullTitleName: "Dasu Invisible Grill – Vijayawada",
  tagline: "Clear View, Better Living",
  phoneDisplay: "+91 7842174626",
  phoneRaw: "+917842174626",
  phoneDigits: "917842174626",
  phoneUrl: "tel:+917842174626",
  whatsappUrl: "https://wa.me/917842174626",
  // Replace with the confirmed production domain before launch for canonical URLs, sitemap & robots.
  siteUrl: "https://dasuinvisiblegrill.com",
  canonicalConfirmed: false,
  address: {
    line1: "#12-5-42, Near Sri Durga Temple,",
    line2: "Vijayawada, Andhra Pradesh – 520010",
    streetAddress: "#12-5-42, Near Sri Durga Temple",
    addressLocality: "Vijayawada",
    addressRegion: "Andhra Pradesh",
    postalCode: "520010",
    addressCountry: "IN",
    full: "#12-5-42, Near Sri Durga Temple, Vijayawada, Andhra Pradesh – 520010",
  },
  coordinates: {
    lat: 16.486528,
    lng: 80.658861,
    dms: `16°29'11.5"N 80°39'31.9"E`,
  },
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=16.486528,80.658861",
  googleMapsEmbedUrl:
    "https://www.google.com/maps?q=16.486528,80.658861&z=16&output=embed",
  serviceCoverage: {
    heading: "All Areas in Vijayawada & Nearby (Within 20 km)",
    shortLabel: "Serving all areas in Vijayawada & within 20 km",
    radiusMeters: 20000,
    radiusKm: 20,
    vijayawadaAreas: [
      "Benz Circle",
      "Governorpet",
      "Labbipet",
      "Patamata",
      "Suryaraopet",
      "Moghalrajpuram",
      "Gunadala",
      "Bhavanipuram",
      "Satyanarayanapuram",
      "Autonagar",
      "Gurunanak Colony",
      "Kanuru",
      "Poranki",
      "Ramavarappadu",
      "Gollapudi",
      "One Town",
    ],
    nearbyAreas: [
      "Tadepalli",
      "Mangalagiri",
      "Kunchanapalli",
      "Penamaluru",
      "Enikepadu",
      "Prasadampadu",
      "Nidamanuru",
      "Nunna",
      "Kankipadu",
      "Ibrahimpatnam",
      "Gannavaram",
    ],
  },
  credit: {
    label: "Website Designed & Developed by Beyond Webco",
    agency: "Beyond Webco",
  },
  seo: {
    defaultTitle:
      "Dasu Invisible Grill Vijayawada | Invisible Grills & Pigeon Protection",
    defaultDescription:
      "Dasu Invisible Grill in Vijayawada offers invisible grills, pigeon control, and mosquito protection solutions for apartments, homes, balconies, windows, and commercial spaces.",
    keywords: [
      "Invisible grill in Vijayawada",
      "Invisible balcony grills Vijayawada",
      "Pigeon control Vijayawada",
      "Pigeon nets Vijayawada",
      "Mosquito mesh Vijayawada",
      "Balcony protection Vijayawada",
      "Window invisible grills Vijayawada",
    ],
  },
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    {
      label: "Services",
      href: "/services/",
      children: [
        {
          label: "All Services",
          href: "/services/",
          description: "Explore every protection solution we offer",
        },
        {
          label: "Invisible Grills",
          href: "/invisible-grills/",
          description: "Balcony, window, staircase & utility area grills",
        },
        {
          label: "Pigeon Control",
          href: "/pigeon-control/",
          description: "Discreet bird protection & balcony safety nets",
        },
        {
          label: "Mosquito Protection",
          href: "/mosquito-protection/",
          description: "Window, door & sliding mosquito mesh solutions",
        },
      ],
    },
    { label: "Gallery", href: "/gallery/" },
    { label: "Contact Us", href: "/contact/" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about/" },
    { label: "Services", href: "/services/" },
    { label: "Gallery", href: "/gallery/" },
    { label: "Contact Us", href: "/contact/" },
  ],
  legalLinks: [
    { label: "Privacy Policy", href: "/privacy-policy/" },
    { label: "Terms and Conditions", href: "/terms-and-conditions/" },
  ],
} as const;

export function buildWhatsAppEnquiryUrl(message: string): string {
  return `${SITE_CONFIG.whatsappUrl}?text=${encodeURIComponent(message)}`;
}
