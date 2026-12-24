export type GalleryCategory =
  | "All"
  | "Invisible Grills"
  | "Pigeon Control"
  | "Ceiling Hangers"
  | "Mosquito Protection";

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, "All">;
  image: string;
  imageAlt: string;
  aspect: "landscape" | "portrait" | "square" | "wide";
}

export interface GalleryVideo {
  id: string;
  title: string;
  caption: string;
  src: string;
}

export const GALLERY_FILTERS: GalleryCategory[] = [
  "All",
  "Invisible Grills",
  "Pigeon Control",
  "Ceiling Hangers",
  "Mosquito Protection",
];

// Genuine installation photographs supplied by Dasu Invisible Grill.
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Multi-Storey Apartment Balconies",
    caption:
      "Vertical invisible grills installed neatly across multi-floor residential balconies.",
    category: "Invisible Grills",
    image: "/images/gallery/balcony-exterior-multistorey.webp",
    imageAlt:
      "Multi-storey apartment building exterior with vertical invisible grills fitted on three balconies",
    aspect: "portrait",
  },
  {
    id: "g-2",
    title: "Panoramic Balcony Sunset View",
    caption:
      "Full-height vertical invisible grill cables preserving open skyline visibility at dusk.",
    category: "Invisible Grills",
    image: "/images/gallery/balcony-panorama-invisible-grill.webp",
    imageAlt:
      "Open apartment balcony view through vertical invisible grills overlooking a pink sunset cityscape",
    aspect: "wide",
  },
  {
    id: "g-3",
    title: "Staircase Invisible Grill",
    caption:
      "Vertical tensioned invisible grill cables running along modern floating staircase treads.",
    category: "Invisible Grills",
    image: "/images/gallery/staircase-invisible-grill.webp",
    imageAlt:
      "Interior floating staircase with vertical stainless steel invisible grill cables",
    aspect: "portrait",
  },
  {
    id: "g-4",
    title: "Bedroom Window Invisible Grill",
    caption:
      "Clean vertical invisible grill installation framing an unobstructed evening skyline view.",
    category: "Invisible Grills",
    image: "/images/gallery/bedroom-window-sunset-view.webp",
    imageAlt:
      "Bedroom window fitted with vertical invisible grill cables looking out over a sunset city view",
    aspect: "wide",
  },
  {
    id: "g-5",
    title: "Pigeon Net & Ceiling Hanger",
    caption:
      "Discreet balcony pigeon safety netting paired with a ceiling-mounted pulley drying hanger.",
    category: "Pigeon Control",
    image: "/images/gallery/pigeon-net-balcony-hanger.webp",
    imageAlt:
      "Balcony enclosed with white pigeon safety netting alongside ceiling-mounted clothes drying rods",
    aspect: "portrait",
  },
  {
    id: "g-6",
    title: "Casement Window Installation",
    caption:
      "Vertical invisible grill cables with cross-wires fitted cleanly across an open casement window.",
    category: "Invisible Grills",
    image: "/images/gallery/casement-window-invisible-grill.webp",
    imageAlt:
      "Open dark-framed casement window fitted with vertical invisible grill cables and horizontal cross-wires",
    aspect: "landscape",
  },
  {
    id: "g-7",
    title: "Utility Balcony & Ceiling Hanger",
    caption:
      "Vertical invisible grill enclosure paired with a ceiling-mounted drying hanger arrangement.",
    category: "Invisible Grills",
    image: "/images/gallery/utility-balcony-ceiling-hanger.webp",
    imageAlt:
      "Apartment utility balcony with vertical invisible grill cables and ceiling-mounted clothes drying rods",
    aspect: "portrait",
  },
  {
    id: "g-8",
    title: "Wide Apartment Window Grill",
    caption:
      "Discreet vertical cables across a multi-panel window keeping daylight and views open.",
    category: "Invisible Grills",
    image: "/images/gallery/apartment-window-sunset-grill.webp",
    imageAlt:
      "Multi-panel apartment window with vertical invisible grills overlooking a golden sunset skyline",
    aspect: "wide",
  },
  {
    id: "g-9",
    title: "High-Rise Horizontal Balcony Grill",
    caption:
      "Horizontal invisible grill cables with cross-ties installed across a high-rise apartment balcony.",
    category: "Invisible Grills",
    image: "/images/gallery/highrise-balcony-horizontal-grill.webp",
    imageAlt:
      "High-rise apartment balcony fitted with horizontal invisible grill cables and cross-ties",
    aspect: "landscape",
  },
  {
    id: "g-10",
    title: "Utility Area Ceiling Hanger",
    caption:
      "Ceiling-mounted pulley clothes drying hanger with stainless steel rods inside a tiled utility area.",
    category: "Ceiling Hangers",
    image: "/images/gallery/ceiling-hanger-utility-area.webp",
    imageAlt:
      "Tiled utility area featuring a ceiling-mounted pulley clothes drying hanger with six stainless steel rods",
    aspect: "portrait",
  },
  {
    id: "g-11",
    title: "Six-Rod Ceiling Drying Hanger",
    caption:
      "Clean overhead pulley installation maximizing floor space in residential utility balconies.",
    category: "Ceiling Hangers",
    image: "/images/gallery/ceiling-hanger-six-rod-view.webp",
    imageAlt:
      "Overhead view of a six-rod ceiling-mounted pulley clothes drying hanger",
    aspect: "portrait",
  },
];

// Genuine installation videos supplied by Dasu Invisible Grill.
export const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: "v-1",
    title: "Site Installation Video 01",
    caption: "Recorded walkthrough of a completed installation site.",
    src: "/videos/project-video-01.mp4",
  },
  {
    id: "v-2",
    title: "Site Installation Video 02",
    caption: "Close look at finished alignment and open balcony visibility.",
    src: "/videos/project-video-02.mp4",
  },
  {
    id: "v-3",
    title: "Site Installation Video 03",
    caption: "Completed residential site video clip.",
    src: "/videos/project-video-03.mp4",
  },
  {
    id: "v-4",
    title: "Site Installation Video 04",
    caption: "Additional installation site walkthrough video.",
    src: "/videos/project-video-04.mp4",
  },
];
