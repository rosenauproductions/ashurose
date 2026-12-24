import type { MetadataRoute } from "next";

/** The pages people should find. /invited is shared by link only. */
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/products", "/updates"].map((path) => ({ url: `https://www.ashurose.com${path}` }));
}
