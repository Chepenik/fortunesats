import type { MetadataRoute } from "next";
import { fortunes } from "@/lib/fortunes";
import { encodeFortuneSlug } from "@/lib/og";
import { getFlags } from "@/lib/flags";

const BASE = "https://fortunesats.com";

// Fortune pages are statically generated from a fixed pool; use the date the
// pool was last modified so crawlers don't re-index unchanged content daily.
const FORTUNE_POOL_LAST_MODIFIED = new Date("2026-05-11");
// Matches the "Last updated" date shown on /terms and /privacy.
const LEGAL_LAST_MODIFIED = new Date("2026-12-24");

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const { leaderboardEnabled } = getFlags();

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE, lastModified: now, changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE}/collection`, lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    // Hidden from nav when the flag is off, so keep it out of the sitemap too.
    ...(leaderboardEnabled
      ? [{ url: `${BASE}/leaderboard`, lastModified: now, changeFrequency: "daily" as const, priority: 0.7 }]
      : []),
    { url: `${BASE}/support`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
    { url: `${BASE}/pack`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/terms`, lastModified: LEGAL_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
    { url: `${BASE}/privacy`, lastModified: LEGAL_LAST_MODIFIED, changeFrequency: "yearly", priority: 0.2 },
  ];

  const fortunePages: MetadataRoute.Sitemap = fortunes.map((f) => ({
    url: `${BASE}/fortune/${encodeFortuneSlug(f.text, f.rarity)}`,
    lastModified: FORTUNE_POOL_LAST_MODIFIED,
    changeFrequency: "yearly" as const,
    priority: f.rarity === "legendary" ? 0.9 : f.rarity === "epic" ? 0.8 : 0.7,
  }));

  return [...staticPages, ...fortunePages];
}
