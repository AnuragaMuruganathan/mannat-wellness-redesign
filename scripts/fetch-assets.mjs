// Downloads the original mannatwellness.com assets into public/images.
// Superseded: public/images now holds resized WebP files (next.config.ts sets
// images.unoptimized), so running this adds raw originals back as duplicates.
// Download into a scratch folder instead and resize before copying anything in.
// Usage: node scripts/fetch-assets.mjs
import { mkdir, writeFile, access } from "node:fs/promises";
import path from "node:path";

const BASE = "https://mannatwellness.com/wp-content/uploads/";
const OUT = path.resolve("public/images");

const assets = {
  // brand
  "brand/logo-full.png": "2022/06/Mannat-Logo.png",
  "brand/logo.png": "2022/04/logo.png",
  "brand/favicon.png": "2022/04/favicon.png",
  "brand/kenran-logo.png": "2024/07/kenran-logo.png",
  "brand/nattis-logo.png": "2024/07/Nattis-Logo-New-min.png",
  "brand/certificates.jpg": "2023/09/YogaSchool-Certificates-Recognization.jpg",
  // about
  "about/welcome.png": "elementor/thumbs/welcome-qsjfmg9lkcs7ix6xzbjoqvk56w6zv83op2kt5c5n28.png",
  "about/mission.jpg": "2024/08/our-misson.jpg",
  "about/why-us.jpg": "2024/08/why-us-1.jpg",
  "about/beach-sunset.jpeg": "2024/08/Yoga-on-the-beach-at-sunset-683x1024.jpeg",
  "about/why-us-tall.jpg": "2024/08/Why-Us-683x1024.jpg",
  "about/hands-heart.jpg": "2022/06/hands-heart-love.jpg",
  // locations
  "locations/kenran-1.jpg": "2024/08/Kenran-Resort-1.jpg",
  "locations/kenran-2.jpg": "2024/08/Kenran-Resort-2.jpg",
  "locations/kenran-3.jpg": "2024/08/Kenran-Resort-3.jpg",
  "locations/kenran-4.jpg": "2024/08/Kenran-Resort-4.jpg",
  "locations/rcg-1.jpg": "2024/08/RCG-1.jpg",
  "locations/rcg-2.jpg": "2024/08/RCG-2.jpg",
  "locations/rcg-3.jpg": "2024/08/RCG-3.jpg",
  "locations/kenran-gallery-1.jpeg": "2023/11/kenran-gallery-1.jpeg",
  "locations/kenran-gallery-3.jpeg": "2023/11/kenran-gallery-3.jpeg",
  "locations/kenran-gallery-4.jpeg": "2023/11/kenran-gallery-4.jpeg",
  "locations/kenran-gallery-5.jpeg": "2023/11/kenran-gallery-5.jpeg",
  // highlights
  "highlights/qi-gong.png": "2024/02/MW-Qi-Gong-Instagram-Post-min.png",
  "highlights/2-day-retreat.jpg": "2024/10/2-Day-Retreat-IG.jpg",
  "highlights/sound-bath.jpg": "2024/10/Sound-Bath-Meditation.jpg",
  "highlights/full-moon.jpg": "2024/10/FullMoon-Ceremony-IG-1.jpg",
  "highlights/thai-monks.jpg": "2024/10/Meditate-with-Thai-monks.jpg",
  "highlights/4-day-retreat.png": "2024/01/MW-4Day-Retreat-IG-2-min.png",
  "highlights/talkshow.jpg": "2024/03/MW-Talkshow.jpg",
  "highlights/acro-yoga.png": "2024/01/Acro-Yoga-Instagram-Post-min.png",
  // team
  "team/ida-risi.jpg": "2022/05/Ida-Risi.jpg",
  "team/rifkal.jpg": "2022/05/Rifkal.jpg",
  "team/yogi.jpeg": "2022/05/Yogi.jpeg",
  "team/sanjay.jpg": "2022/05/Sanjay.jpg",
  "team/lisa.jpg": "2022/05/Lisa-Jane-McKnight-1.jpg",
  "team/gaurav.jpg": "2022/05/Gaurav-Negi.jpg",
  "team/ni-kadek.jpg": "2023/09/Ni-Kadek-Artuti-Pradnya.jpg",
  // retreat
  "retreat/hero.webp": "elementor/thumbs/DSC03558-min-scaled-qp91vyhv3xa1a9otnd27fj60twxpfuhrl2t5nakopk.webp",
  "retreat/villa-1.webp": "2024/06/DSC03263-min-scaled.webp",
  "retreat/villa-2.webp": "2024/06/DSC03349-min-scaled.webp",
  "retreat/villa-3.webp": "2024/06/IMG_7968-1-min-768x1024.webp",
  "retreat/icon-yoga.png": "2024/06/yoga.png",
  "retreat/icon-spa.png": "2024/06/spa.png",
  "retreat/icon-all-inclusive.png": "2024/06/all-inclusive.png",
  "retreat/icon-vegetarian.png": "2024/06/vegetarian.png",
  // ytt
  "ytt/teacher.png": "elementor/thumbs/Yoga-Teacher-min-qcfz2bwwwbm26vpvfj5ajle923me3c2tikxerbv8jk.png",
  "ytt/icon-4.png": "2022/05/4-min.png",
  "ytt/icon-5.png": "2022/05/5-min.png",
  "ytt/icon-6.png": "2022/05/6-min.png",
  "ytt/icon-8.png": "2022/05/8-min.png",
  "ytt/icon-9.png": "2022/05/9-min.png",
  "ytt/icon-10.png": "2022/05/10-min.png",
  // decor
  "decor/background-1.png": "2022/05/background-1.png",
  "decor/background-2.png": "2022/05/background-2.png",
  "decor/diwali.png": "2023/11/MW-Diwali-2-min.png",
};

const exists = (p) => access(p).then(() => true, () => false);

let failed = 0;
for (const [dest, src] of Object.entries(assets)) {
  const file = path.join(OUT, dest);
  if (await exists(file)) continue;
  const res = await fetch(BASE + src, { headers: { "User-Agent": "Mozilla/5.0" } });
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !type.startsWith("image/")) {
    console.error(`✗ ${dest} (${res.status} ${type})`);
    failed++;
    continue;
  }
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${dest}`);
}
process.exit(failed ? 1 : 0);
