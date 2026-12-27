import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { PublicPage, Breadcrumbs } from "@/components/public-page"
import { JsonLd } from "@/components/json-ld"
import { caseStudies, getCaseStudy } from "@/lib/case-studies"
import { formatLaunchDate } from "@/lib/products"
import { absoluteUrl, breadcrumbSchema, pageMetadata, PERSON_ID, WEBSITE_ID } from "@/lib/seo"

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()
  return pageMetadata({
    title: `${study.productName} by Roman Hancel | ${study.focus}`,
    description: study.summary,
    path: `/projects/${study.slug}`,
    image: study.product.image,
    imageAlt: `${study.productName} project illustration`,
  })
}

export default async function CaseStudyPage({ params }: Props) {
  const study = getCaseStudy((await params).slug)
  if (!study) notFound()
  const { product } = study
  const path = `/projects/${study.slug}`
  const softwareId = absoluteUrl(`${path}#software`)
  return (
    <PublicPage>
      <JsonLd graph={[
        { "@type": "WebPage", "@id": absoluteUrl(`${path}#page`), url: absoluteUrl(path), name: `${product.name} by Roman Hancel`, description: study.summary, isPartOf: { "@id": WEBSITE_ID }, author: { "@id": PERSON_ID }, mainEntity: { "@id": softwareId } },
        { "@type": "SoftwareApplication", "@id": softwareId, name: product.name, url: product.url, description: study.summary, applicationCategory: study.category, image: absoluteUrl(product.image), creator: { "@id": PERSON_ID } },
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Projects", path: "/projects" }, { name: product.name, path }]),
      ]} />
      <Breadcrumbs items={[{ label: "Projects", href: "/projects" }, { label: product.name }]} />
      <article className="mx-auto max-w-5xl">
        <header className="grid items-center gap-8 border-b pb-10 md:grid-cols-2">
          <div className="space-y-4">
            <p className="text-sm font-medium text-primary">Founder case study</p>
            <h1 className="font-handwriting text-5xl md:text-6xl">{product.name} by Roman Hancel</h1>
            <p className="text-xl text-muted-foreground">{study.summary}</p>
            <Button asChild><a href={product.url} target="_blank" rel="noopener noreferrer">Visit {product.name}</a></Button>
          </div>
          <Image src={product.image} alt={`${product.name} project illustration`} width={700} height={400} sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 500px" priority className="aspect-video w-full rounded-lg border object-cover" />
        </header>
        <div className="grid gap-12 pt-10 md:grid-cols-[minmax(0,1fr)_260px]">
          <div className="space-y-9">
            <section className="space-y-3"><h2 className="font-handwriting text-3xl">Project context</h2><p className="leading-relaxed text-muted-foreground">{study.context}</p></section>
            <section className="space-y-3"><h2 className="font-handwriting text-3xl">Technical approach</h2><p className="leading-relaxed text-muted-foreground">{study.approach}</p></section>
            <section className="space-y-3"><h2 className="font-handwriting text-3xl">Who it serves</h2><p className="leading-relaxed text-muted-foreground">{study.audience}</p></section>
            <section className="space-y-4">
              <h2 className="font-handwriting text-3xl">Related projects</h2>
              <div className="grid gap-3 sm:grid-cols-2">
                {study.related.map((slug) => {
                  const related = getCaseStudy(slug)
                  return related && <Link key={slug} href={`/projects/${slug}`} className="rounded-lg border p-4 hover:border-primary"><span className="font-semibold">{related.productName}</span><span className="mt-1 block text-sm text-muted-foreground">{related.focus}</span></Link>
                })}
              </div>
            </section>
          </div>
          <aside className="space-y-6 rounded-lg border bg-card p-5 self-start">
            <div className="space-y-2"><h2 className="text-sm font-semibold">Creator</h2><Link href="/about" className="text-primary hover:underline">Roman Hancel</Link></div>
            <div className="space-y-2">
              <h2 className="text-sm font-semibold">Platforms and resources</h2>
              <ul className="space-y-2 text-sm">{product.platforms.map((platform) => <li key={platform.name}>{platform.href ? <a href={platform.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{platform.name}</a> : platform.name}</li>)}</ul>
              {product.links && <ul className="space-y-2 text-sm">{product.links.map((link) => <li key={link.href}><a href={link.href} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{link.label}</a></li>)}</ul>}
            </div>
            {product.productHunt && <div className="space-y-2">
              <h2 className="text-sm font-semibold">Product Hunt</h2>
              {product.productHunt.status === "launched" ? <ul className="space-y-3 text-sm">{product.productHunt.launches.map((launch) => <li key={launch.url}><a href={launch.url} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">{launch.tagline}</a><time dateTime={launch.date} className="block text-muted-foreground">{formatLaunchDate(launch.date)}</time></li>)}</ul> : <p className="text-sm text-muted-foreground">Launch in preparation</p>}
              <Link href="/launches" className="block text-sm text-primary hover:underline">View launch history</Link>
            </div>}
          </aside>
        </div>
      </article>
    </PublicPage>
  )
}
