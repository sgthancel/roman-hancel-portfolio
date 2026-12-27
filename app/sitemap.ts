import type { MetadataRoute } from "next"
import { caseStudies } from "@/lib/case-studies"
import { absoluteUrl } from "@/lib/seo"

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/about", "/projects", "/launches", "/contact", ...caseStudies.map(({ slug }) => `/projects/${slug}`)]
  return paths.map((path) => ({ url: absoluteUrl(path) }))
}
