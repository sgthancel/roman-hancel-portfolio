// Single source of truth for the products shown on the portfolio.

export type Launch = {
  date: string // YYYY-MM-DD, launch day on Product Hunt (Pacific time)
  tagline: string
  url: string // public launch page
}

// A product can only be "launched" with at least one dated, linked launch.
// Before changing a status, confirm the launch is live on Product Hunt.
export type ProductHuntStatus =
  | { status: "preparing" }
  | { status: "launched"; launches: [Launch, ...Launch[]] } // newest first

export type ProductLink = { label: string; href: string }

export type Platform = { name: string; href?: string }

export type Product = {
  name: string
  domain: string
  url: string
  cta?: string
  image: string
  tagline: string
  description: string
  platforms: Platform[]
  builtWithOpenVerb?: boolean
  links?: ProductLink[]
  productHunt?: ProductHuntStatus
}

export type ProductGroup = { title: string; description: string; products: Product[] }

export const productGroups: ProductGroup[] = [
  {
    title: "Surveying & Careers",
    description: "Where it started: tools for land surveyors and people working toward a license",
    products: [
      {
        name: "Survey Manager",
        domain: "surveymanagerapp.com",
        url: "https://surveymanagerapp.com",
        image: "/images/cards/survey-manager-web.jpg",
        tagline: "Job maps, GIS exports and invoices for land surveyors",
        description:
          "Track survey jobs on a map from first call to final invoice, with web, Windows and QGIS editions sold separately. The site also offers the SurveyBot AI chatbot, AI services and website templates.",
        platforms: [
          { name: "Web", href: "https://app.surveymanagerapp.com" },
          { name: "Windows" },
          { name: "QGIS", href: "https://surveymanagerapp.com/qgis-plugin" },
          {
            name: "Chrome",
            href: "https://chromewebstore.google.com/detail/surveymanager-companion/fppejfdgfcacjehhljoeehdobjbkgina",
          },
        ],
        links: [
          { label: "SurveyBot & AI", href: "https://surveymanagerapp.com/services/ai" },
          { label: "Templates", href: "https://surveymanagerapp.com/website_templates" },
        ],
        productHunt: { status: "preparing" },
      },
      {
        name: "Survey Manager App",
        domain: "app.surveymanagerapp.com",
        url: "https://app.surveymanagerapp.com",
        cta: "Open App",
        image: "/images/cards/survey-manager-app.jpg",
        tagline: "Survey Manager in your browser, from the office or the field",
        description:
          "The web edition of Survey Manager: every job on a map, project boards with survey steps, client pages, a shared team workspace and invoicing.",
        platforms: [{ name: "Web" }],
        productHunt: { status: "preparing" },
      },
      {
        name: "Elevatr",
        domain: "elevatr.dev",
        url: "https://www.elevatr.dev",
        image: "/images/cards/elevatr.jpg",
        tagline: "Track the work experience hours you need for your license",
        description:
          "Log hours by category, workplace and project, see your progress toward licensure, and generate reports. Elevatr grew out of SurveyPath, a tracker for land surveyors, and now serves many licensed professions.",
        platforms: [
          { name: "Web" },
          {
            name: "Android",
            href: "https://play.google.com/store/apps/details?id=com.sgthancel.elevatrmobileapp",
          },
          { name: "Windows", href: "https://www.elevatr.dev/apps" },
        ],
        productHunt: { status: "preparing" },
      },
    ],
  },
  {
    title: "Developer & Productivity Tools",
    description: "Open standards and tools for building software and keeping projects organized",
    products: [
      {
        name: "OpenVerb",
        domain: "openverb.org",
        url: "https://www.openverb.org",
        image: "/images/cards/openverb.jpg",
        tagline: "The open standard for AI actions",
        description:
          "Define what AI agents are allowed to do as structured verbs, so each action can be validated and checked before it runs. Free and open source, and the foundation for several products on this page.",
        platforms: [
          { name: "GitHub", href: "https://github.com/sgthancel/openverb" },
          { name: "Python", href: "https://pypi.org/project/openverb/" },
          { name: "npm", href: "https://www.npmjs.com/package/openverb" },
        ],
        productHunt: {
          status: "launched",
          launches: [
            {
              date: "2026-07-08",
              tagline: "Define AI actions as executable verb schemas",
              url: "https://www.producthunt.com/posts/openverb-2",
            },
            {
              date: "2025-12-09",
              tagline: "The universal execution layer for AI agents",
              url: "https://www.producthunt.com/posts/openverb",
            },
          ],
        },
      },
      {
        name: "PaywallOS",
        domain: "paywallos.openverb.org",
        url: "https://paywallos.openverb.org",
        image: "/images/cards/paywallos.jpg",
        tagline: "Gate and monetize actions in AI apps, agents and APIs",
        description:
          "Put the paywall on the action instead of the page. Name what your software can do, choose which plans include it, and check access on your server before it runs. Includes Stripe Checkout and billing portal flows.",
        platforms: [{ name: "Web" }, { name: "HTTP API", href: "https://paywallos.openverb.org/docs/quick-start" }],
        builtWithOpenVerb: true,
        productHunt: { status: "preparing" },
      },
      {
        name: "FolderCopilot",
        domain: "foldercopilot.com",
        url: "https://www.foldercopilot.com",
        image: "/images/cards/foldercopilot.jpg",
        tagline: "Describe a project, get a ready-to-use folder structure",
        description:
          "Start from a template, generate a custom folder structure with AI, or point it at a messy folder and review a tidier layout before anything moves.",
        platforms: [
          { name: "Web" },
          { name: "Windows", href: "https://www.foldercopilot.com/desktop" },
          {
            name: "Chrome",
            href: "https://chromewebstore.google.com/detail/folder-copilot/cbpoamdpipelmdpimdfgpinkclbngjgo",
          },
        ],
        productHunt: { status: "preparing" },
      },
    ],
  },
  {
    title: "Stories, Music & Learning",
    description: "New ways to explore places, people and ideas",
    products: [
      {
        name: "Topics Archive",
        domain: "topicsarchive.openverb.org",
        url: "https://topicsarchive.openverb.org",
        image: "/images/cards/topics.jpg",
        tagline: "World Cup matches, biographies, history, anything as music",
        description:
          "A growing collection of AI-assisted songs organized by subject instead of artist, covering biographies, countries, the Bible, history and the 2026 World Cup.",
        platforms: [
          { name: "Web" },
          { name: "Android", href: "https://play.google.com/store/apps/details?id=org.openverb.topicsarchive" },
        ],
        productHunt: {
          status: "launched",
          launches: [
            {
              date: "2026-06-24",
              tagline: "World Cup matches, biographies, history, anything as music",
              url: "https://www.producthunt.com/posts/topics-archive",
            },
          ],
        },
      },
      {
        name: "Open Music Atlas",
        domain: "openmusicatlas.org",
        url: "https://openmusicatlas.org",
        image: "/images/cards/openmusicatlas.jpg",
        tagline: "A world map with an original song for every country",
        description:
          "Choose a place on the map and hear an original song about its landscape, history and culture. The 2026 Founding Edition covers 203 places and is free to explore with no account.",
        platforms: [{ name: "Web" }],
        productHunt: { status: "preparing" },
      },
      {
        name: "GeoGazette",
        domain: "geo-studio.vercel.app",
        url: "https://geo-studio.vercel.app",
        image: "/images/cards/geostudio.jpg",
        tagline: "Turn any written story into a narrated, animated map video",
        description:
          "Give it a history, a lesson or a news explainer. It finds the places, builds map scenes and animates the routes, ready to share as a link or export as MP4. Formerly GeoStudio.",
        platforms: [{ name: "Web" }],
        builtWithOpenVerb: true,
        productHunt: { status: "preparing" },
      },
      {
        name: "PrepAI",
        domain: "prepai.foldercopilot.com",
        url: "https://prepai.foldercopilot.com",
        image: "/images/cards/prep-course-ai.jpg",
        tagline: "Turn one prompt into a personalized prep course with quizzes",
        description:
          "Describe an exam, certification or topic and get a structured course with short lessons, read-aloud narration and a quiz for every module. Formerly Prep Course AI.",
        platforms: [{ name: "Web" }],
        productHunt: { status: "preparing" },
      },
      {
        name: "OpenBlog",
        domain: "openblog.openverb.org",
        url: "https://openblog.openverb.org",
        image: "/images/cards/openblog.jpg",
        tagline: "Publish, import and discover independent blogs",
        description:
          "Write in Markdown or bring your existing blog in by RSS, then get discovered through topics, AI exploration and browser games built from real posts.",
        platforms: [{ name: "Web" }],
        builtWithOpenVerb: true,
        productHunt: { status: "preparing" },
      },
    ],
  },
  {
    title: "Everyday Life & Marketing",
    description: "Practical assistants for home, health and getting the word out",
    products: [
      {
        name: "GroceryAI",
        domain: "grocery.openverb.org",
        url: "https://grocery.openverb.org",
        image: "/images/cards/groceryai.jpg",
        tagline: "Grocery lists, pantry and store search in one AI chat",
        description:
          "Build lists by chatting, track your pantry with use-by dates, plan meals on a calendar, and search products at Kroger-family stores. Free to use.",
        platforms: [{ name: "Web" }],
        builtWithOpenVerb: true,
        productHunt: { status: "preparing" },
      },
      {
        name: "CareVoice AI",
        domain: "carevoiceai.org",
        url: "https://www.carevoiceai.org",
        image: "/images/cards/carevoiceai.jpg",
        tagline: "An AI patient advocate that listens and documents",
        description:
          "Describe symptoms, keep a symptom timeline and generate a care report to share with your care team. Not a replacement for emergency services: in an emergency, call your local emergency number.",
        platforms: [{ name: "Web" }],
      },
      {
        name: "Vibe Marketing Studio",
        domain: "vibeflyers.com",
        url: "https://www.vibeflyers.com",
        image: "/images/cards/vibemarketingstudio.jpg",
        tagline: "Physical and digital marketing in one place",
        description:
          "Home of Vibe Flyers: AI-assisted social media posting alongside flyer and gig marketing campaigns with GPS-tagged proof of posting.",
        platforms: [{ name: "Web" }],
      },
      {
        name: "AI Tracker",
        domain: "aitracker.dev",
        url: "https://www.aitracker.dev",
        image: "/images/cards/aitracker.jpg",
        tagline: "A guide to the AI ecosystem",
        description:
          "A directory of AI platforms and tools with a spotlight for indie developers, who can submit their own projects.",
        platforms: [{ name: "Web" }],
      },
      {
        name: "Roman Hancel Digital Twin",
        domain: "vibeflyers.com",
        url: "https://www.vibeflyers.com/twin/6snlg3gjb1prbk4w9yd40q",
        cta: "Chat with Digital Twin",
        image: "/images/cards/digital-twin.jpg",
        tagline: "Chat with an AI version of me",
        description:
          "Ask about my work, get my take on surveying and development, or talk through a project idea. Hosted on Vibe Marketing Studio.",
        platforms: [{ name: "Web" }],
      },
    ],
  },
]

export const completedLaunches = productGroups
  .flatMap((group) => group.products)
  .flatMap((product) =>
    product.productHunt?.status === "launched"
      ? product.productHunt.launches.map((launch) => ({ ...launch, product: product.name }))
      : [],
  )
  .sort((a, b) => b.date.localeCompare(a.date))

export function formatLaunchDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  })
}
