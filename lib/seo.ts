import type { Metadata } from "next"

export const SITE_URL = "https://www.romanhancel.com"
export const SITE_NAME = "Roman Hancel"
export const PERSON_ID = `${SITE_URL}/about#person`
export const WEBSITE_ID = `${SITE_URL}/#website`
export const HOME_TITLE = "Roman Hancel | Software Founder, AI Developer & Geospatial Technologist"
export const HOME_DESCRIPTION =
  "Explore Roman Hancel's independent software ecosystem: AI action infrastructure, geospatial applications, professional tools, productivity software, and creative learning projects."

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).toString()

export function pageMetadata({
  title, description, path, image = "/og-image.jpg", imageAlt = "Roman Hancel portfolio",
}: {
  title: string
  description: string
  path: string
  image?: string
  imageAlt?: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(path) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url: absoluteUrl(path),
      title,
      description,
      images: [{ url: absoluteUrl(image), alt: imageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [absoluteUrl(image)],
    },
  }
}

export const privateMetadata: Metadata = {
  title: "Private Strategy Portal | Roman Hancel",
  description: "Password-protected strategy portal.",
  robots: { index: false, follow: false },
}

export const person = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: absoluteUrl("/about"),
  image: absoluteUrl("/profile-parchment.png"),
  jobTitle: ["Independent software developer", "Geospatial technologist", "Software founder"],
  knowsAbout: ["AI action infrastructure", "Geospatial technology", "Land surveying", "Software development"],
  sameAs: [
    "https://github.com/sgthancel",
    "https://linkedin.com/in/roman-hancel-bb0b49196",
    "https://www.youtube.com/@GeoDevSpace",
  ],
}

export const website = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: absoluteUrl("/"),
  publisher: { "@id": PERSON_ID },
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  const current = items[items.length - 1]
  return {
    "@type": "BreadcrumbList",
    "@id": absoluteUrl(`${current.path}#breadcrumbs`),
    name: `Breadcrumbs for ${current.name}`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}
