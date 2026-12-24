import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SRC_DIR =
  "C:/Users/ssaip/.gemini/antigravity/brain/5294981c-9237-482f-a28d-cd36b7685efc";
const OUT_DIR = path.resolve("public/images");

fs.mkdirSync(OUT_DIR, { recursive: true });

const JOBS = [
  {
    src: "luxury_invisible_grill_balcony_hero_1798121498136.jpg",
    out: "hero-invisible-grills.webp",
    width: 1800,
    height: 1012,
    fit: "cover",
    quality: 82,
  },
  {
    src: "hero_invisible_balcony_netting_1798121491643.jpg",
    out: "hero-pigeon-control.webp",
    width: 1800,
    height: 1012,
    fit: "cover",
    quality: 82,
  },
  {
    src: "hero_living_room_mesh_doors_1798121492416.jpg",
    out: "hero-mosquito-protection.webp",
    width: 1800,
    height: 1012,
    fit: "cover",
    quality: 82,
  },
  {
    src: "invisible_grill_balcony_v2_1798121513600.jpg",
    out: "about-installation.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 84,
  },
  {
    src: "invisible_grill_balcony_1798121493533.jpg",
    out: "service-invisible-grills.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 84,
  },
  {
    src: "hero_invisible_balcony_netting_v2_1798121541808.jpg",
    out: "service-pigeon-control.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 84,
  },
  {
    src: "pleated_balcony_screen_door_v2_1798121435270.jpg",
    out: "service-mosquito-protection.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 84,
  },
  {
    src: "pleated_balcony_screen_door_1798121418008.jpg",
    out: "gallery-sliding-mesh.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
  {
    src: "contemporary_apartment_invisible_grill_1798121416812.jpg",
    out: "app-apartments.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
  {
    src: "south_indian_minimalist_house_exterior_1798121414923.jpg",
    out: "app-independent-houses.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
  {
    src: "luxury_villa_terrace_invisible_grill_1798121415586.jpg",
    out: "app-luxury-villas.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
  {
    src: "corner_bedroom_invisible_grill_1798121416993.jpg",
    out: "app-windows.webp",
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
  // Clean architectural detail crops for Offices, Staircases, and Utility Areas until genuine site photos are supplied
  {
    src: "contemporary_apartment_invisible_grill_1798121416812.jpg",
    out: "app-offices.webp",
    extract: { left: 420, top: 200, width: 680, height: 510 },
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
  {
    src: "invisible_grill_balcony_1798121493533.jpg",
    out: "app-staircases.webp",
    extract: { left: 40, top: 60, width: 680, height: 510 },
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
  {
    src: "hero_invisible_balcony_netting_v2_1798121541808.jpg",
    out: "app-utility-areas.webp",
    extract: { left: 520, top: 150, width: 760, height: 570 },
    width: 1200,
    height: 900,
    fit: "cover",
    quality: 82,
  },
];

async function run() {
  for (const job of JOBS) {
    const inputPath = path.join(SRC_DIR, job.src);
    const outputPath = path.join(OUT_DIR, job.out);
    if (!fs.existsSync(inputPath)) {
      console.warn(`Missing source: ${inputPath}`);
      continue;
    }
    let pipeline = sharp(inputPath);
    if (job.extract) {
      pipeline = pipeline.extract(job.extract);
    }
    const info = await pipeline
      .resize(job.width, job.height, {
        fit: job.fit,
        position: job.position ?? "center",
      })
      .webp({ quality: job.quality, effort: 5 })
      .toFile(outputPath);

    console.log(
      `✓ ${job.out} (${info.width}x${info.height}, ${Math.round(info.size / 1024)} KB)`
    );
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
