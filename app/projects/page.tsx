import Link from "next/link"
import Image from "next/image"
import { PublicPage, Breadcrumbs } from "@/components/public-page"
import { JsonLd } from "@/components/json-ld"
import { getProductCaseStudy } from "@/lib/case-studies"
import { productGroups } from "@/lib/products"
import { absoluteUrl, breadcrumbSchema, pageMetadata, PERSON_ID, WEBSITE_ID } from "@/lib/seo"

const title = "Software Projects by Roman Hancel | Founder Portfolio"
const description = "Explore Roman Hancel's independent software projects and founder case studies across AI infrastructure, surveying, geospatial technology, productivity, and education."
export const metadata = pageMetadata({ title, description, path: "/projects" })

export default function ProjectsPage() {
  return (
    <PublicPage>
      <JsonLd graph={[
        { "@type": "CollectionPage", "@id": absoluteUrl("/projects#page"), name: title, description, url: absoluteUrl("/projects"), isPartOf: { "@id": WEBSITE_ID }, author: { "@id": PERSON_ID } },
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }]),
      ]} />
      <Breadcrumbs items={[{ label: "Projects" }]} />
      <div className="mb-12 max-w-3xl space-y-4">
        <h1 className="font-handwriting text-5xl md:text-6xl">Software projects by Roman Hancel</h1>
        <p className="text-lg text-muted-foreground">Explore the independent products I build, their technical approaches, and the problems that connect them. Each case study explains the project in the context of my work as a founder and developer.</p>
        <Link href="/about" className="text-primary hover:underline">About the founder</Link>
      </div>
      <div className="space-y-14">
        {productGroups.map((group) => (
          <section key={group.title} className="space-y-5">
            <div><h2 className="font-handwriting text-4xl">{group.title}</h2><p className="text-muted-foreground">{group.description}</p></div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {group.products.map((product) => {
                const study = getProductCaseStudy(product.name)
                return (
                  <article key={product.name} className="flex flex-col overflow-hidden rounded-lg border bg-card">
                    <Image src={product.image} alt="" width={350} height={200} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw" className="aspect-video w-full object-cover" />
                    <div className="flex flex-1 flex-col gap-3 p-5">
                      <h3 className="font-handwriting text-2xl">{study ? <Link href={`/projects/${study.slug}`} className="hover:text-primary hover:underline">{product.name}</Link> : product.name}</h3>
                      <p className="text-sm text-muted-foreground">{study && product.name !== "Survey Manager App" ? study.summary : product.description}</p>
                      <div className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-3 text-sm font-medium">
                        {study && <Link href={`/projects/${study.slug}`} className="text-primary hover:underline">Read case study</Link>}
                        <a href={product.url} className="hover:underline" target="_blank" rel="noopener noreferrer">Official website</a>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        ))}
      </div>
      <p className="mt-12 text-muted-foreground">See the <Link href="/launches" className="text-primary hover:underline">public launch history</Link> or return to the <Link href="/#projects" className="text-primary hover:underline">full homepage showcase</Link>.</p>
    </PublicPage>
  )
}
