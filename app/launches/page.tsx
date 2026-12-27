import Link from "next/link"
import { PublicPage, Breadcrumbs } from "@/components/public-page"
import { JsonLd } from "@/components/json-ld"
import { getProductCaseStudy } from "@/lib/case-studies"
import { completedLaunches, formatLaunchDate } from "@/lib/products"
import { absoluteUrl, breadcrumbSchema, pageMetadata, WEBSITE_ID } from "@/lib/seo"

const title = "Product Launch History | Roman Hancel"
const description = "Browse recorded Product Hunt launches for Roman Hancel's independent software projects, with dates, project context, and original launch links."
export const metadata = pageMetadata({ title, description, path: "/launches" })

export default function LaunchesPage() {
  return (
    <PublicPage>
      <JsonLd graph={[
        { "@type": "CollectionPage", name: title, description, url: absoluteUrl("/launches"), isPartOf: { "@id": WEBSITE_ID } },
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Launches", path: "/launches" }]),
      ]} />
      <Breadcrumbs items={[{ label: "Launches" }]} />
      <div className="mx-auto max-w-3xl space-y-8">
        <header className="space-y-4">
          <h1 className="font-handwriting text-5xl md:text-6xl">Product Hunt launch history</h1>
          <p className="text-lg text-muted-foreground">A record of completed public launches across my independent software portfolio. Follow each original listing or explore how it fits into the wider ecosystem.</p>
        </header>
        <ol className="divide-y border-y">
          {completedLaunches.map((launch) => {
            const study = getProductCaseStudy(launch.product)
            return (
              <li key={launch.url} className="flex flex-col gap-3 py-6 sm:flex-row sm:gap-8">
                <time dateTime={launch.date} className="w-28 shrink-0 text-sm text-muted-foreground">{formatLaunchDate(launch.date)}</time>
                <div className="space-y-2">
                  <h2 className="font-handwriting text-2xl">{launch.product}</h2>
                  <p className="text-muted-foreground">{launch.tagline}</p>
                  <div className="flex flex-wrap gap-4 text-sm font-medium">
                    <a href={launch.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">View Product Hunt launch</a>
                    {study && <Link href={`/projects/${study.slug}`} className="hover:underline">Read case study</Link>}
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
        <p className="text-sm text-muted-foreground">Explore the <Link href="/projects" className="text-primary hover:underline">complete product portfolio</Link> for current product links and launch status.</p>
      </div>
    </PublicPage>
  )
}
