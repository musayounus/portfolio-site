import type { MetadataRoute } from "next";
import { projects, SITE_URL } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", ...Object.keys(projects).map((slug) => `/work/${slug}`)].map((path) => ({
    url: SITE_URL + path,
  }));
}
