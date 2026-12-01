import type { MetadataRoute } from "next";
import { puppies } from "@/data/puppies";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/puppies", "/happy-families", "/how-it-works", "/faq", "/contact", "/gone-home"];
  return [
    ...pages.map((p) => ({
      url: `${site.url}${p}`,
      changeFrequency: (p === "/puppies" || p === "" ? "daily" : "monthly") as "daily" | "monthly",
      priority: p === "" ? 1 : p === "/puppies" ? 0.9 : 0.6,
    })),
    ...puppies.map((p) => ({
      url: `${site.url}/puppies/${p.slug}`,
      changeFrequency: "weekly" as const,
      priority: p.status === "available" ? 0.8 : 0.4,
      images: [`${site.url}${p.cover.src}`],
    })),
  ];
}
