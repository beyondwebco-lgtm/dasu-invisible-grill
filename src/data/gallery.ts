export type GalleryCategory =
  | "All"
  | "Invisible Grills"
  | "Pigeon Control"
  | "Mosquito Protection";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  imageAlt: string;
  aspect: "landscape" | "portrait" | "square";
}

export const GALLERY_FILTERS: GalleryCategory[] = [
  "All",
  "Invisible Grills",
  "Pigeon Control",
  "Mosquito Protection",
];

// Representative architectural reference imagery only — replace with genuine completed Vijayawada project photos once supplied.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "High-Rise Balcony Concept",
    caption: "Representative reference showing open-view apartment balcony aesthetics.",
    category: "Invisible Grills",
    image: "/images/hero-invisible-grills.webp",
    imageAlt: "Representative architectural photo of a high-rise apartment balcony view",
    aspect: "landscape",
  },
  {
    id: "g-2",
    title: "Residential Facade Harmony",
    caption: "Representative multi-storey apartment elevation with clean balcony lines.",
    category: "Invisible Grills",
    image: "/images/app-apartments.webp",
    imageAlt: "Representative photo of a contemporary residential apartment facade",
    aspect: "portrait",
  },
  {
    id: "g-3",
    title: "Fresh Balcony Living",
    caption: "Representative outdoor balcony setting suited for discreet bird protection.",
    category: "Pigeon Control",
    image: "/images/hero-pigeon-control.webp",
    imageAlt: "Representative photo of a clean sunlit residential balcony overlooking greenery",
    aspect: "square",
  },
  {
    id: "g-4",
    title: "Sliding Doorway Airflow",
    caption: "Representative living room opening suited for sliding mosquito mesh options.",
    category: "Mosquito Protection",
    image: "/images/hero-mosquito-protection.webp",
    imageAlt: "Representative interior photo of sliding balcony doors in a bright living room",
    aspect: "landscape",
  },
  {
    id: "g-5",
    title: "Precision Cable Detail",
    caption: "Representative close-up showing slim anodized framing adaptable to open stair landings.",
    category: "Invisible Grills",
    image: "/images/app-staircases.webp",
    imageAlt: "Representative close-up photo of vertical stainless steel invisible grill cables",
    aspect: "portrait",
  },
  {
    id: "g-6",
    title: "Villa Terrace Openness",
    caption: "Representative luxury villa terrace framed for unobstructed outdoor greenery.",
    category: "Invisible Grills",
    image: "/images/app-luxury-villas.webp",
    imageAlt: "Representative photo of a modern villa terrace overlooking trees",
    aspect: "landscape",
  },
  {
    id: "g-7",
    title: "Clean Utility & Service Zone",
    caption: "Representative bright utility balcony suited for bird protection planning.",
    category: "Pigeon Control",
    image: "/images/app-utility-areas.webp",
    imageAlt: "Representative photo of a neat modern balcony utility zone",
    aspect: "square",
  },
  {
    id: "g-8",
    title: "Daylight Corner Window",
    caption: "Representative bedroom corner window suited for mosquito mesh and window grills.",
    category: "Mosquito Protection",
    image: "/images/app-windows.webp",
    imageAlt: "Representative photo of a bright bedroom corner window",
    aspect: "landscape",
  },
  {
    id: "g-9",
    title: "Balcony Edge Detail",
    caption: "Representative architectural balcony edge showing clean natural daylight.",
    category: "Pigeon Control",
    image: "/images/about-installation.webp",
    imageAlt: "Representative close-up architectural photo of a modern balcony edge",
    aspect: "square",
  },
  {
    id: "g-10",
    title: "Residential Doorway Transition",
    caption: "Representative interior-to-balcony doorway suited for door mosquito mesh.",
    category: "Mosquito Protection",
    image: "/images/service-mosquito-protection.webp",
    imageAlt: "Representative photo of a sunlit doorway leading to a residential balcony",
    aspect: "portrait",
  },
  {
    id: "g-11",
    title: "Independent House Sit-Out",
    caption: "Representative contemporary house exterior with clean balcony openings.",
    category: "Invisible Grills",
    image: "/images/app-independent-houses.webp",
    imageAlt: "Representative photo of a contemporary independent house balcony",
    aspect: "landscape",
  },
  {
    id: "g-12",
    title: "Pleated Balcony Screen",
    caption: "Representative residential balcony opening fitted with sleek sliding pleated mesh.",
    category: "Mosquito Protection",
    image: "/images/gallery-sliding-mesh.webp",
    imageAlt: "Representative photo of a sleek pleated sliding mosquito mesh door opening onto a balcony",
    aspect: "landscape",
  },
];
