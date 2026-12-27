import { productGroups } from "@/lib/products"

type CaseStudy = {
  slug: string
  productName: string
  focus: string
  summary: string
  context: string
  approach: string
  audience: string
  category: string
  related: string[]
}

// Founder-focused editorial content, separate from product marketing copy.
// Official destinations, platforms, and launch records remain in products.ts.
const entries: CaseStudy[] = [
  {
    slug: "openverb",
    productName: "OpenVerb",
    focus: "AI Action Infrastructure",
    summary: "Roman Hancel's open-source approach to making AI actions explicit, executable, and governed by policy.",
    context: "As AI systems move beyond generating text into operating software, the interface between an agent's intent and a real action becomes important. OpenVerb is Roman's infrastructure project for that boundary: an action should have a defined meaning and inputs rather than rely on an ambiguous instruction.",
    approach: "The project describes actions as structured verbs with parameters and results. Validation and policy checks can be applied before execution, and receipts can describe what occurred. OpenVerb is distributed through public packages and a repository so developers can build on the same action model rather than create an unrelated integration for every application.",
    audience: "Developers building AI agents, tools, integrations, and applications that need structured execution.",
    category: "DeveloperApplication",
    related: ["paywallos", "geogazette", "groceryai", "openblog"],
  },
  {
    slug: "folder-copilot",
    productName: "FolderCopilot",
    focus: "AI Workspace Organization",
    summary: "A portfolio case study in translating project intent into an organized file and folder workspace.",
    context: "A new project often begins with decisions about where documents, assets, and working files belong. FolderCopilot applies AI to that organizational problem, making the structure of a workspace something a person can describe and review instead of assembling every directory manually.",
    approach: "Templates provide reusable starting points, while AI-generated structures accommodate different kinds of projects. The product also supports reviewing proposed reorganizations of existing folders before changes are made. Its web, Windows, and browser-extension editions explore different entry points into the same workflow.",
    audience: "Individuals, developers, and teams organizing files and establishing repeatable project workspaces.",
    category: "UtilitiesApplication",
    related: ["prepai", "openverb"],
  },
  {
    slug: "elevatr",
    productName: "Elevatr",
    focus: "Professional Experience Tracking",
    summary: "How a surveying experience tracker evolved into a broader tool for documenting progress toward professional licensure.",
    context: "Roman's background in land surveying makes the problem of documenting qualifying work particularly relevant. Experience is accumulated across projects and categories over time, and reconstructing that record later can be difficult. Elevatr grew from SurveyPath, a survey-focused tracker, into a product for multiple licensed professions.",
    approach: "The application organizes experience logs by category, workplace, and project, with progress views and reports. The emphasis is on creating a usable record of work already performed, rather than replacing a licensing board's requirements or determining whether experience qualifies.",
    audience: "Licensure candidates, trainees, and professionals who need an organized record of their work experience.",
    category: "BusinessApplication",
    related: ["survey-manager", "prepai"],
  },
  {
    slug: "survey-manager",
    productName: "Survey Manager",
    focus: "Geospatial Software",
    summary: "Roman Hancel's application of surveying and GIS experience to project organization, spatial workflows, and business records.",
    context: "Survey work extends beyond collecting and processing spatial measurements. A project also involves a location, deliverables, a client, office and field tasks, and administrative records. Survey Manager explores how these pieces can be organized around the project rather than handled as unrelated documents.",
    approach: "The product uses mapping as an entry point to project records and includes workflow and invoicing tools. The web application, Windows edition, and QGIS plugin serve different contexts within the wider surveying workflow. The separate browser application is an edition of this product, not an unrelated founder project.",
    audience: "Land surveying professionals and firms managing geospatial projects and associated records.",
    category: "BusinessApplication",
    related: ["elevatr", "geogazette"],
  },
  {
    slug: "topics-archive",
    productName: "Topics Archive",
    focus: "Music as a Knowledge Archive",
    summary: "Roman Hancel's exploration of subject-based discovery through AI-assisted music.",
    context: "Music collections are commonly organized around performers and albums. Topics Archive instead begins with a subject: a historical event, biography, place, sporting event, or idea. This makes a song another way of exploring a topic alongside more conventional learning materials.",
    approach: "Songs are organized into thematic collections, including historical and biographical subjects. The archive combines a structured browsing experience with AI-assisted music creation. It is a creative interpretation of knowledge rather than a substitute for primary sources or factual research.",
    audience: "Curious listeners, educators, and people interested in exploring topics through music.",
    category: "MultimediaApplication",
    related: ["open-music-atlas", "prepai", "openblog"],
  },
  {
    slug: "open-music-atlas",
    productName: "Open Music Atlas",
    focus: "Geography Through Music",
    summary: "A creative geospatial project linking places, original songs, and cultural exploration on an interactive map.",
    context: "Open Music Atlas brings Roman's interests in geography and creative media together. Instead of treating a map solely as a source of spatial data, it uses locations as a way to discover songs about the places they represent.",
    approach: "The map connects each place to an original song exploring aspects of its landscape, history, or culture. The founding edition covers countries and territories, bringing a geographic organizing principle to a large music collection. It complements the broader subject-based organization of Topics Archive.",
    audience: "Geography enthusiasts, learners, and listeners interested in discovering countries and territories through music.",
    category: "MultimediaApplication",
    related: ["topics-archive", "geogazette"],
  },
  {
    slug: "paywallos",
    productName: "PaywallOS",
    focus: "Action-Based Monetization",
    summary: "A practical application of OpenVerb's action model to software access and billing policies.",
    context: "Traditional software paywalls often protect a page, but an API or AI agent may expose many distinct capabilities from the same interface. PaywallOS applies the idea of a named action to the question of whether a user is entitled to execute a particular capability.",
    approach: "Applications define actions and associate them with access rules or plans. Checks take place on the server before the action runs. The product's billing integration connects those access decisions to subscription workflows, illustrating how OpenVerb's action model can support practical software infrastructure.",
    audience: "Developers and product teams designing access control and monetization for AI applications and APIs.",
    category: "DeveloperApplication",
    related: ["openverb", "folder-copilot"],
  },
  {
    slug: "openblog",
    productName: "OpenBlog",
    focus: "Independent Writing and Discovery",
    summary: "A developer project exploring how independent articles can be published, imported, and discovered by topic.",
    context: "Independent writers often publish across separate websites and feeds. OpenBlog explores a shared discovery layer in which content can be found through subjects and connections, rather than depending solely on a reader already knowing the author's website.",
    approach: "Markdown publishing and RSS import provide two paths into the platform. Topic-oriented browsing and AI-assisted exploration connect articles to readers. The project also experiments with using real posts as the source for interactive experiences, illustrating another use of the OpenVerb ecosystem.",
    audience: "Independent bloggers, readers, and developers interested in open content discovery.",
    category: "SocialNetworkingApplication",
    related: ["openverb", "topics-archive"],
  },
  {
    slug: "prepai",
    productName: "PrepAI",
    focus: "Personalized Learning Structure",
    summary: "A case study in turning an open-ended learning objective into an organized set of lessons and practice questions.",
    context: "Preparing for an examination or learning an unfamiliar subject can be as much an organizing problem as a content problem. PrepAI applies structured generation to the learning process by breaking a broad objective into more manageable modules.",
    approach: "A learner describes a subject or exam, and the application organizes a course with lessons, narration, and quizzes. The module structure gives learners a concrete way to work through material and test their understanding. Generated content should be checked against authoritative exam materials when accuracy matters.",
    audience: "Independent learners, certification candidates, and people organizing self-directed study.",
    category: "EducationalApplication",
    related: ["folder-copilot", "elevatr"],
  },
  {
    slug: "groceryai",
    productName: "GroceryAI",
    focus: "Everyday AI Workflows",
    summary: "An OpenVerb-powered application connecting conversational assistance to lists, pantry records, and meal planning.",
    context: "Everyday household planning involves small, repetitive actions: adding items to a list, checking what is already available, and deciding what needs to be purchased. GroceryAI explores how a conversational interface can sit on top of those practical records.",
    approach: "The application connects chat with structured grocery lists, pantry information, meal planning, and product search where supported. Instead of treating the conversation as the complete product, it gives the assistant specific tasks tied to the underlying workflow.",
    audience: "People organizing grocery shopping and household food inventories.",
    category: "LifestyleApplication",
    related: ["openverb", "folder-copilot"],
  },
  {
    slug: "geogazette",
    productName: "GeoGazette",
    focus: "Animated Geospatial Storytelling",
    summary: "Formerly GeoStudio, a project connecting geographic narratives to animated map scenes and shareable visual stories.",
    context: "A written explanation of an event or place can be difficult to follow when its geography is not visible. GeoGazette explores how text and spatial information can work together to communicate movement, relationships, and change over time.",
    approach: "The workflow turns a narrative into map scenes, animated paths, and accompanying narration. OpenVerb's geospatial and motion tooling provides a foundation for treating those scenes as structured visual instructions. The project brings together Roman's GIS background and work on declarative software infrastructure.",
    audience: "Geography educators, storytellers, researchers, and creators of explanatory map visuals.",
    category: "MultimediaApplication",
    related: ["openverb", "open-music-atlas", "survey-manager"],
  },
]

export const caseStudies = entries.map((entry) => {
  const product = productGroups.flatMap((group) => group.products).find((item) => item.name === entry.productName)
  if (!product) throw new Error(`Case study has no product record: ${entry.productName}`)
  return { ...entry, product }
})

export function getCaseStudy(slug: string) {
  return caseStudies.find((entry) => entry.slug === slug)
}

export function getProductCaseStudy(productName: string) {
  // Both Survey Manager cards point to the same product family case study.
  return caseStudies.find((entry) =>
    entry.productName === (productName === "Survey Manager App" ? "Survey Manager" : productName)
  )
}
