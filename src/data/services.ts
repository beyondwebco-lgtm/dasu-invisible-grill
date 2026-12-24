export interface ServiceCategory {
  id: string;
  slug: string;
  href: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  summary: string;
  heroDescription: string;
  image: string;
  imageAlt: string;
  secondaryImage: string;
  secondaryImageAlt: string;
  enquiryValue: string;
  // Individual service types are proposed categories — confirm with the business owner before publishing final scope.
  proposedSubServices: {
    title: string;
    description: string;
  }[];
  keyHighlights: string[];
  suitableSpaces: string[];
}

export const SERVICES: ServiceCategory[] = [
  {
    id: "invisible-grills",
    slug: "invisible-grills",
    href: "/invisible-grills/",
    title: "Invisible Grill Solutions",
    shortTitle: "Invisible Grills",
    eyebrow: "Solution 01",
    summary:
      "Modern invisible grill solutions designed to preserve open outdoor visibility, airflow, and the clean architectural look of your spaces.",
    heroDescription:
      "Thoughtfully planned invisible grill installations for balconies, windows, staircases, and utility openings across residential and commercial properties in Vijayawada.",
    image: "/images/service-invisible-grills.webp",
    imageAlt:
      "Modern apartment balcony architecture framed for unobstructed outdoor views",
    secondaryImage: "/images/about-installation.webp",
    secondaryImageAlt:
      "Clean architectural balcony edge detail showcasing open sky and greenery",
    enquiryValue: "Invisible Grills",
    proposedSubServices: [
      {
        title: "Balcony Invisible Grills",
        description:
          "Clean linear grill arrangements tailored to modern apartment and residential balconies without blocking natural light or views.",
      },
      {
        title: "Window Invisible Grills",
        description:
          "Discreet window protection designed to suit contemporary frames while maintaining ventilation and open outward sightlines.",
      },
      {
        title: "Apartment Invisible Grills",
        description:
          "Coordinated balcony and window options suited for multi-storey residential buildings where architectural uniformity matters.",
      },
      {
        title: "Staircase Invisible Grills",
        description:
          "Minimalist vertical protection options for open staircases, double-height landings, and interior mezzanine corridors.",
      },
      {
        title: "Utility Area Grills",
        description:
          "Practical enclosures for utility balconies and service openings that allow continuous air circulation and daylight.",
      },
    ],
    keyHighlights: [
      "Preserves open views and architectural facade aesthetics",
      "Allows comfortable daylight and natural cross-ventilation",
      "Planned to match individual balcony, window, or staircase layouts",
      "Suitable for apartments, independent houses, villas, and offices",
    ],
    suitableSpaces: [
      "Balconies",
      "Windows",
      "Apartments",
      "Independent Houses",
      "Luxury Villas",
      "Staircases",
      "Utility Areas",
    ],
  },
  {
    id: "pigeon-control",
    slug: "pigeon-control",
    href: "/pigeon-control/",
    title: "Pigeon Control Solutions",
    shortTitle: "Pigeon Control",
    eyebrow: "Solution 02",
    summary:
      "Practical bird protection solutions that help keep balconies, windows, and utility areas cleaner and more comfortable.",
    heroDescription:
      "Discreet pigeon control and bird netting options planned to protect residential and commercial openings while keeping spaces bright and airy.",
    image: "/images/service-pigeon-control.webp",
    imageAlt:
      "Clean, bright modern residential balcony overlooking greenery and open sky",
    secondaryImage: "/images/app-utility-areas.webp",
    secondaryImageAlt:
      "Bright modern apartment utility and balcony space designed for clean airflow",
    enquiryValue: "Pigeon Control",
    proposedSubServices: [
      {
        title: "Balcony Bird Protection",
        description:
          "Discreet enclosures to discourage pigeons from roosting or nesting on everyday living balconies.",
      },
      {
        title: "Pigeon Safety Nets",
        description:
          "Practical netting solutions planned for open balcony spans, ledges, and building elevation recesses.",
      },
      {
        title: "Window Bird Protection",
        description:
          "Targeted bird protection options for window recesses, AC ledges, and exterior projections.",
      },
      {
        title: "Utility Area Bird Protection",
        description:
          "Clean protection for washing, drying, and service utility balconies to help keep floors and fixtures tidy.",
      },
    ],
    keyHighlights: [
      "Helps reduce bird mess and upkeep across balconies and utility areas",
      "Maintains natural sunlight and everyday ventilation",
      "Measured and fitted to the shape of your open space",
      "Designed for both residential homes and commercial premises",
    ],
    suitableSpaces: [
      "Balconies",
      "Utility Areas",
      "Windows",
      "Apartments",
      "Offices",
      "Independent Houses",
    ],
  },
  {
    id: "mosquito-protection",
    slug: "mosquito-protection",
    href: "/mosquito-protection/",
    title: "Mosquito Protection Solutions",
    shortTitle: "Mosquito Protection",
    eyebrow: "Solution 03",
    summary:
      "Explore practical mosquito mesh options for windows, doors, and living spaces so you can enjoy fresh air indoors.",
    heroDescription:
      "Cleanly integrated mosquito mesh solutions for residential windows, doorways, and balcony entrances in Vijayawada.",
    image: "/images/service-mosquito-protection.webp",
    imageAlt:
      "Sunlit modern living room opening to a balcony through sleek sliding glass doors",
    secondaryImage: "/images/app-windows.webp",
    secondaryImageAlt:
      "Contemporary bedroom corner window letting in daylight and fresh air",
    enquiryValue: "Mosquito Protection",
    proposedSubServices: [
      {
        title: "Window Mosquito Mesh",
        description:
          "Neat mesh configurations tailored to residential window openings so windows can stay open for fresh air.",
      },
      {
        title: "Door Mosquito Mesh",
        description:
          "Everyday mosquito protection solutions for balcony entrances, garden doorways, and utility doors.",
      },
      {
        title: "Sliding Mosquito Mesh",
        description:
          "Space-saving sliding options designed to complement modern wide glass openings and contemporary interiors.",
      },
      {
        title: "Mesh Solutions for Residential Spaces",
        description:
          "Coordinated mesh planning across bedrooms, living rooms, kitchens, and sit-out areas based on site requirements.",
      },
    ],
    keyHighlights: [
      "Encourages natural airflow while keeping rooms more comfortable",
      "Designed to blend neatly with modern window and door openings",
      "Options adaptable to compact windows and wider balcony doorways",
      "Confirmed on site during measurement and quotation",
    ],
    suitableSpaces: [
      "Windows",
      "Balconies",
      "Apartments",
      "Independent Houses",
      "Luxury Villas",
      "Offices",
    ],
  },
];

export const HERO_SLIDES = [
  {
    id: "slide-invisible-grills",
    eyebrow: "Invisible Grills",
    title: "Safety Without Compromising Your View",
    description:
      "Modern invisible grill solutions that preserve the beauty and openness of your living space.",
    image: "/images/hero-invisible-grills.webp",
    imageAlt:
      "Contemporary high-rise apartment balcony overlooking a wide open horizon",
    serviceHref: "/invisible-grills/",
    enquiryService: "Invisible Grills",
  },
  {
    id: "slide-pigeon-control",
    eyebrow: "Pigeon Control",
    title: "Keep Your Balconies Clean and Protected",
    description:
      "Practical bird protection solutions designed for comfortable residential and commercial spaces.",
    image: "/images/hero-pigeon-control.webp",
    imageAlt:
      "Clean sunlit modern apartment balcony framed by greenery and open sky",
    serviceHref: "/pigeon-control/",
    enquiryService: "Pigeon Control",
  },
  {
    id: "slide-mosquito-protection",
    eyebrow: "Mosquito Protection",
    title: "Enjoy Fresh Air, Without Unwanted Mosquitoes",
    description:
      "Explore mosquito protection solutions for your windows, doors and living spaces.",
    image: "/images/hero-mosquito-protection.webp",
    imageAlt:
      "Airy modern living room opening onto a sunlit balcony with slim dark door framing",
    serviceHref: "/mosquito-protection/",
    enquiryService: "Mosquito Protection",
  },
] as const;

export const BENEFITS = [
  {
    title: "Safety-Focused Solutions",
    description:
      "Thoughtfully planned protection tailored to balconies, windows, staircases, and open living spaces.",
    icon: "shield",
  },
  {
    title: "Clear and Open Views",
    description:
      "Maintain daylight, natural ventilation, and clean outdoor sightlines without heavy visual clutter.",
    icon: "eye",
  },
  {
    title: "Pigeon Protection",
    description:
      "Practical bird protection options that help keep balconies, ledges, and utility spaces clean.",
    icon: "bird",
  },
  {
    title: "Mosquito Protection",
    description:
      "Mesh solutions for windows and doorways designed for fresh, comfortable indoor living.",
    icon: "wind",
  },
] as const;

export const WHY_CHOOSE_US = [
  {
    title: "Modern architectural appearance",
    description:
      "Clean, understated lines that complement contemporary apartments, homes, villas, and offices.",
  },
  {
    title: "Safety-conscious solutions",
    description:
      "Practical protection planned carefully around the openings and everyday movement of each space.",
  },
  {
    title: "Unobstructed outdoor visibility",
    description:
      "Designed to let natural light and open views remain the centerpiece of your balcony or window.",
  },
  {
    title: "Customized installation options",
    description:
      "Configurations discussed after reviewing your exact site dimensions, layout, and preferences.",
  },
  {
    title: "Comfortable ventilation",
    description:
      "Encourage steady fresh airflow across living rooms, bedrooms, balconies, and utility areas.",
  },
  {
    title: "Vijayawada & nearby 20 km coverage",
    description:
      "Serving all areas in Vijayawada and surrounding localities within 20 km for local enquiries and site measurements.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "Contact Our Team",
    description:
      "Call us directly or send an enquiry via WhatsApp with your location and space details.",
  },
  {
    step: "02",
    title: "Discuss Your Requirements",
    description:
      "Share whether you need invisible grills, pigeon control, or mosquito protection options.",
  },
  {
    step: "03",
    title: "Measurement and Quotation",
    description:
      "Arrange a measurement discussion to review suitable configurations and receive a clear quotation.",
  },
  {
    step: "04",
    title: "Installation",
    description:
      "Proceed with scheduled installation once scope, dimensions, and pricing are confirmed.",
  },
] as const;
