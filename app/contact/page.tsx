import Link from "next/link"
import { ContactForm } from "@/components/contact-form"
import { PublicPage, Breadcrumbs } from "@/components/public-page"
import { JsonLd } from "@/components/json-ld"
import { absoluteUrl, breadcrumbSchema, pageMetadata, PERSON_ID, WEBSITE_ID } from "@/lib/seo"

const title = "Contact Roman Hancel | Software Projects & Collaboration"
const description = "Contact Roman Hancel about his software ecosystem, open-source work, geospatial technology, or collaboration opportunities."
export const metadata = pageMetadata({ title, description, path: "/contact" })

export default function ContactPage() {
  return (
    <PublicPage>
      <JsonLd graph={[
        { "@type": "ContactPage", name: title, description, url: absoluteUrl("/contact"), about: { "@id": PERSON_ID }, isPartOf: { "@id": WEBSITE_ID } },
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }]),
      ]} />
      <Breadcrumbs items={[{ label: "Contact" }]} />
      <div className="mx-auto grid max-w-4xl gap-12 md:grid-cols-2">
        <div className="space-y-4">
          <h1 className="font-handwriting text-5xl">Contact Roman Hancel</h1>
          <p className="text-lg text-muted-foreground">Get in touch about software projects, technical work, or collaboration.</p>
          <p className="text-sm leading-relaxed text-muted-foreground">For a question about a particular product, include its name. You can find official product websites and available resources in the <Link href="/projects" className="text-primary hover:underline">project directory</Link>.</p>
          <p><a href="mailto:surveypath1@gmail.com" className="text-primary hover:underline">surveypath1@gmail.com</a></p>
          <p><a href="https://linkedin.com/in/roman-hancel-bb0b49196" className="text-primary hover:underline">Connect on LinkedIn</a></p>
        </div>
        <ContactForm />
      </div>
    </PublicPage>
  )
}
