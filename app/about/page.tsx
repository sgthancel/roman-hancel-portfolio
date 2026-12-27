import Link from "next/link"
import Image from "next/image"
import { PublicPage, Breadcrumbs } from "@/components/public-page"
import { JsonLd } from "@/components/json-ld"
import { absoluteUrl, breadcrumbSchema, pageMetadata, person, PERSON_ID, website, WEBSITE_ID } from "@/lib/seo"

const title = "About Roman Hancel | Software Founder & Geospatial Technologist"
const description = "Meet Roman Hancel, an independent software founder whose work connects geography, land surveying, AI infrastructure, and practical applications."
export const metadata = pageMetadata({ title, description, path: "/about" })

export default function AboutPage() {
  return (
    <PublicPage>
      <JsonLd graph={[
        person,
        website,
        { "@type": "ProfilePage", "@id": absoluteUrl("/about#profile"), url: absoluteUrl("/about"), name: "About Roman Hancel", description, mainEntity: { "@id": PERSON_ID }, isPartOf: { "@id": WEBSITE_ID } },
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "About", path: "/about" }]),
      ]} />
      <Breadcrumbs items={[{ label: "About" }]} />
      <article className="mx-auto max-w-4xl space-y-10">
        <header className="flex flex-col items-start gap-8 md:flex-row md:items-center">
          <div className="flex-1 space-y-4">
            <h1 className="font-handwriting text-5xl md:text-6xl">About Roman Hancel</h1>
            <p className="text-xl text-muted-foreground">Independent software founder, AI developer, and geospatial technologist.</p>
            <p className="leading-relaxed">My work connects practical problems in land surveying and geospatial technology with independent software development, AI infrastructure, and creative learning products.</p>
          </div>
          <Image src="/profile-parchment.png" alt="Portrait of Roman Hancel" width={240} height={240} priority className="aspect-square w-48 rounded-full border-4 border-primary object-cover" />
        </header>
        <section className="space-y-3 border-t pt-8">
          <h2 className="font-handwriting text-4xl">From geography to software</h2>
          <p className="leading-relaxed text-muted-foreground">My background in geography, geospatial technology, and land surveying informs the way I approach software: organize information, make complex workflows easier to navigate, and connect data to practical decisions. <Link href="/projects/survey-manager" className="text-primary hover:underline">Survey Manager</Link> and <Link href="/projects/elevatr" className="text-primary hover:underline">Elevatr</Link> are examples of applying that experience to professional tools.</p>
        </section>
        <section className="space-y-3">
          <h2 className="font-handwriting text-4xl">AI infrastructure and independent products</h2>
          <p className="leading-relaxed text-muted-foreground">My work on <Link href="/projects/openverb" className="text-primary hover:underline">OpenVerb</Link> explores how AI actions can be described, validated, and executed through structured interfaces. Other products apply related ideas to more specific workflows, from action-based billing with <Link href="/projects/paywallos" className="text-primary hover:underline">PaywallOS</Link> to organizing workspaces with <Link href="/projects/folder-copilot" className="text-primary hover:underline">FolderCopilot</Link>.</p>
        </section>
        <section className="space-y-3">
          <h2 className="font-handwriting text-4xl">Creative and educational technology</h2>
          <p className="leading-relaxed text-muted-foreground"><Link href="/projects/topics-archive" className="text-primary hover:underline">Topics Archive</Link>, <Link href="/projects/open-music-atlas" className="text-primary hover:underline">Open Music Atlas</Link>, and <Link href="/projects/geogazette" className="text-primary hover:underline">GeoGazette</Link> explore different ways to connect knowledge, geography, music, and visual storytelling.</p>
        </section>
        <section className="space-y-3">
          <h2 className="font-handwriting text-4xl">Find my work</h2>
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            <li><Link href="/projects" className="text-primary hover:underline">Software projects</Link></li>
            <li><Link href="/launches" className="text-primary hover:underline">Launch history</Link></li>
            <li><a href="https://github.com/sgthancel" className="text-primary hover:underline">GitHub</a></li>
            <li><a href="https://linkedin.com/in/roman-hancel-bb0b49196" className="text-primary hover:underline">LinkedIn</a></li>
            <li><a href="https://www.youtube.com/@GeoDevSpace" className="text-primary hover:underline">GeoDevSpace on YouTube</a></li>
            <li><Link href="/contact" className="text-primary hover:underline">Contact</Link></li>
          </ul>
        </section>
      </article>
    </PublicPage>
  )
}
