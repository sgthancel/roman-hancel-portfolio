import Link from "next/link"
import type { ReactNode } from "react"
import { ThemeToggle } from "@/components/theme-toggle"

export const publicNav = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Products" },
  { href: "/launches", label: "Launches" },
  { href: "/#donate", label: "Support" },
  { href: "/contact", label: "Contact" },
]

export function PublicHeader() {
  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
      <div className="container flex flex-wrap items-center justify-between gap-3 py-3 md:min-h-16">
        <Link href="/" className="font-handwriting text-2xl text-primary">Roman Hancel</Link>
        <nav aria-label="Main navigation" className="order-last flex w-full flex-wrap items-center gap-x-4 gap-y-2 md:order-none md:w-auto">
          {publicNav.map(({ href, label }) => (
            <Link key={href} href={href} className="text-sm font-medium hover:text-primary">{label}</Link>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  )
}

export function PublicFooter() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col gap-4 py-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Roman Hancel. All rights reserved.</p>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-4 text-sm">
          <Link href="/about" className="hover:underline">About</Link>
          <Link href="/projects" className="hover:underline">Projects</Link>
          <Link href="/launches" className="hover:underline">Launch history</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
          <Link href="/strategy" className="text-muted-foreground hover:underline">Private strategy portal</Link>
        </nav>
      </div>
    </footer>
  )
}

export function PublicPage({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PublicHeader />
      <main className="container flex-1 py-12 md:py-20">{children}</main>
      <PublicFooter />
    </div>
  )
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        <li><Link href="/" className="hover:underline">Home</Link></li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-2">
            <span aria-hidden="true">/</span>
            {item.href ? <Link href={item.href} className="hover:underline">{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  )
}
