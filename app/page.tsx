import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Github, Linkedin, Twitter, Facebook, Instagram, Mail } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { ProductCard } from "@/components/product-card"
import { completedLaunches, formatLaunchDate, productGroups } from "@/lib/products"
import UnfinishedPlatforms from "../components/unfinished-platforms"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-2 font-handwriting text-2xl">
            <span className="text-primary">Roman Hancel</span>
          </div>
          <nav className="hidden md:flex gap-6">
            <Link href="/strategy" className="text-sm font-medium hover:text-primary">
              Strategy
            </Link>
            <Link href="#projects" className="text-sm font-medium hover:text-primary">
              Products
            </Link>
            <Link href="#launches" className="text-sm font-medium hover:text-primary">
              Launches
            </Link>
            <Link href="#donate" className="text-sm font-medium hover:text-primary">
              Support
            </Link>
            <Link href="#contact" className="text-sm font-medium hover:text-primary">
              Contact
            </Link>
            <ThemeToggle />
          </nav>
          <div className="md:hidden">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container py-24 md:py-32">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-4 text-center md:text-left">
            <h1 className="text-5xl md:text-7xl font-handwriting tracking-tight">
              Independent Software, from <span className="text-primary">Surveying to AI</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-[700px]">
              I'm Roman Hancel, a land surveyor and self-taught developer. I build software for surveyors, developers,
              learners, and everyday life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">
              <Button asChild size="lg">
                <Link href="#projects">View My Products</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="#contact">Get In Touch</Link>
              </Button>
            </div>
          </div>
          <div className="flex-1 flex justify-center md:justify-end">
            <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-primary">
              <Image src="/profile-parchment.png" alt="Roman Hancel" fill className="object-cover object-top" priority />
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="container py-24 space-y-16">
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-handwriting tracking-tight">Products</h2>
          <p className="text-muted-foreground max-w-[700px]">
            Independent products, each with its own purpose and home, all designed and built by me
          </p>
        </div>

        {productGroups.map((group) => (
          <div key={group.title} className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-3xl font-handwriting">{group.title}</h3>
              <p className="text-muted-foreground">{group.description}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {group.products.map((product) => (
                <ProductCard key={product.name} product={product} />
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Product Hunt Launches Section */}
      <section id="launches" className="bg-muted py-24">
        <div className="container max-w-3xl space-y-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-handwriting tracking-tight">Product Hunt Launches</h2>
            <p className="text-muted-foreground max-w-[700px]">Completed launches, newest first</p>
          </div>
          <ul className="divide-y border-y">
            {completedLaunches.map((launch) => (
              <li key={launch.url}>
                <a
                  href={launch.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:gap-6"
                >
                  <time dateTime={launch.date} className="w-28 shrink-0 text-sm text-muted-foreground">
                    {formatLaunchDate(launch.date)}
                  </time>
                  <span>
                    <span className="font-medium group-hover:underline">{launch.product}</span>
                    <span className="block text-sm text-muted-foreground">{launch.tagline}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Unfinished Platforms Section */}
      <UnfinishedPlatforms />

      {/* Books & Music Section */}
      <section className="container py-24 space-y-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-handwriting tracking-tight">Books & Music</h2>
          <p className="text-muted-foreground max-w-[700px]">
            Creative works and resources
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8 max-w-4xl mx-auto">
          <Card className="card-highlight">
            <CardHeader>
              <CardTitle className="font-handwriting text-2xl">Built From the Ground Up</CardTitle>
              <CardDescription>By Roman Hancel</CardDescription>
            </CardHeader>
            <CardContent>
              <Image
                src="/images/cards/built-from-the-ground-up.jpg"
                alt="Built From the Ground Up"
                width={350}
                height={200}
                className="rounded-md mb-4 object-cover w-full"
              />
              <p className="text-sm text-muted-foreground">
                A comprehensive summary of the techniques and methodologies used to build my applications. Learn the strategies behind successful app development.
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <a href="https://6829743742592.gumroad.com/l/builtfromthegroundup" target="_blank" rel="noopener noreferrer">
                  Get the Book
                </a>
              </Button>
            </CardFooter>
          </Card>

          <Card className="card-highlight">
            <CardHeader>
              <CardTitle className="font-handwriting text-2xl">The Smear Campaign</CardTitle>
              <CardDescription>Debut Album by Roman Hancel</CardDescription>
            </CardHeader>
            <CardContent>
              <Image
                src="/images/cards/the-smear-campaign.jpg"
                alt="The Smear Campaign"
                width={350}
                height={200}
                className="rounded-md mb-4 object-cover w-full"
              />
              <p className="text-sm text-muted-foreground">
                My debut album featuring AI-assisted music about real life. Available on YouTube and Topics Archive.
              </p>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
              <Button asChild className="w-full">
                <a href="https://topicsarchive.openverb.org/albums/the-smear-campaign" target="_blank" rel="noopener noreferrer">
                  Listen on Topics Archive
                </a>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <a href="https://youtube.com/playlist?list=PLUPR89uUIsA84wyqSY230lMMbQ_GtWQPs&si=E59ugY6qs9Mqv20X" target="_blank" rel="noopener noreferrer">
                  Listen on YouTube
                </a>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </section>

      {/* Donate Section */}
      <section id="donate" className="bg-muted py-24">
        <div className="container space-y-8">
          <div className="flex flex-col items-center text-center space-y-4">
            <h2 className="text-4xl md:text-5xl font-handwriting tracking-tight">Support My Work</h2>
            <p className="text-muted-foreground max-w-[700px]">
              Your contributions help keep these tools alive and growing. Every donation makes a difference.
            </p>
          </div>

          <div className="flex justify-center mt-8">
            <Button asChild size="lg" className="bg-[#6772E5] hover:bg-[#5469D4]">
              <a href="https://buy.stripe.com/5kAcPU1PsfE0d5C8ww" target="_blank" rel="noopener noreferrer">
                <span className="flex items-center gap-2">💳 Donate via Stripe</span>
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container py-24 space-y-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-handwriting tracking-tight">Get In Touch</h2>
          <p className="text-muted-foreground max-w-[700px]">
            Have questions or want to discuss a project? Send me a message.
          </p>
        </div>

        <div className="max-w-[600px] mx-auto mt-8">
          <form className="space-y-4" action="https://formspree.io/f/mgvkoadq" method="POST">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Input name="name" placeholder="Your Name" required />
              </div>
              <div className="space-y-2">
                <Input name="email" type="email" placeholder="Your Email" required />
              </div>
            </div>
            <div className="space-y-2">
              <Textarea name="message" placeholder="Your Message" className="min-h-[150px]" required />
            </div>
            <Button type="submit" className="w-full">
              Send Message
            </Button>
          </form>
        </div>
      </section>

      {/* Social Media Section */}
      <section className="container py-12 space-y-8">
        <div className="flex flex-col items-center text-center space-y-4">
          <h2 className="text-4xl md:text-5xl font-handwriting tracking-tight">Follow Me</h2>
          <p className="text-muted-foreground max-w-[700px]">Connect with me on social media</p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-8">
          <Link
            href="https://github.com/sgthancel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <Github className="h-8 w-8" />
            <span className="sr-only">GitHub</span>
          </Link>
          <Link
            href="https://linkedin.com/in/roman-hancel-bb0b49196"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <Linkedin className="h-8 w-8" />
            <span className="sr-only">LinkedIn</span>
          </Link>
          <Link
            href="https://x.com/surveydbapp?s=21"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <Twitter className="h-8 w-8" />
            <span className="sr-only">Twitter/X</span>
          </Link>
          <Link
            href="https://www.facebook.com/land.surveyor.gis.database.manager.pro"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <Facebook className="h-8 w-8" />
            <span className="sr-only">Facebook</span>
          </Link>
          <Link
            href="https://www.instagram.com/romanhancel/profilecard/?igsh=MW5lcmhja2hoM2hveA=="
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <Instagram className="h-8 w-8" />
            <span className="sr-only">Instagram</span>
          </Link>
          <Link
            href="http://www.youtube.com/@GeoDevSpace"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-8 w-8"
            >
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
            </svg>
            <span className="sr-only">YouTube</span>
          </Link>
          <Link href="mailto:surveypath1@gmail.com" className="text-muted-foreground hover:text-primary">
            <Mail className="h-8 w-8" />
            <span className="sr-only">Email</span>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="container py-8 md:py-12 flex flex-col md:flex-row items-center justify-between">
          <div className="text-center md:text-left mb-4 md:mb-0">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Roman Hancel. All rights reserved.
            </p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-sm text-muted-foreground">
              <span className="font-handwriting text-lg">Built with ❤️ for the future of surveying</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
