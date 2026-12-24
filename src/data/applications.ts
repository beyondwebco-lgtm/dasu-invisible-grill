export interface ApplicationItem {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const APPLICATIONS: ApplicationItem[] = [
  {
    id: "apartments",
    title: "Apartments",
    description: "Coordinated balcony, window, and utility solutions suited to multi-storey living.",
    image: "/images/app-apartments.webp",
    imageAlt: "Modern multi-storey residential apartment building with clean glass balconies",
  },
  {
    id: "independent-houses",
    title: "Independent Houses",
    description: "Practical protection tailored to open sit-outs, upper floors, and window openings.",
    image: "/images/app-independent-houses.webp",
    imageAlt: "Contemporary independent residential house exterior with crisp modern balcony",
  },
  {
    id: "luxury-villas",
    title: "Luxury Villas",
    description: "Refined, understated finishes that align with expansive terraces and villa facades.",
    image: "/images/app-luxury-villas.webp",
    imageAlt: "Luxury modern villa terrace overlooking landscaped greenery",
  },
  {
    id: "balconies",
    title: "Balconies",
    description: "Open-view balcony protection options that preserve daylight and everyday comfort.",
    image: "/images/hero-invisible-grills.webp",
    imageAlt: "Spacious modern residential balcony with panoramic outdoor sightline",
  },
  {
    id: "windows",
    title: "Windows",
    description: "Neat window protection and mesh configurations designed for fresh air and visibility.",
    image: "/images/app-windows.webp",
    imageAlt: "Bright modern bedroom corner window opening to natural daylight",
  },
  {
    id: "offices",
    title: "Offices",
    description: "Clean architectural facade and balcony lines adaptable to open office corridors.",
    image: "/images/app-offices.webp",
    imageAlt: "Contemporary commercial-style building facade and clean glass balcony lines",
  },
  {
    id: "staircases",
    title: "Staircases",
    description: "Minimalist vertical grill aesthetic adaptable to open staircases and landings.",
    image: "/images/app-staircases.webp",
    imageAlt: "Detail of taut vertical invisible grill cables suitable for minimalist architectural spaces",
  },
  {
    id: "utility-areas",
    title: "Utility Areas",
    description: "Airy protection style for service balconies to help keep utility zones tidy and usable.",
    image: "/images/app-utility-areas.webp",
    imageAlt: "Bright clean balcony corner showing discreet transparent netting suitable for utility spaces",
  },
];
