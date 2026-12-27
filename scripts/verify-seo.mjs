// Run against a local production server: node scripts/verify-seo.mjs http://localhost:3000
// Or verify build artifacts without network: node scripts/verify-seo.mjs --static
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { join } from "node:path"

const staticMode = process.argv[2] === "--static"
const origin = new URL(staticMode ? "http://localhost:3000" : process.argv[2] || "http://localhost:3000")
const canonical = "https://www.romanhancel.com"
const expectedProjects = [
  "openverb", "folder-copilot", "elevatr", "survey-manager", "topics-archive",
  "open-music-atlas", "paywallos", "openblog", "prepai", "groceryai", "geogazette",
]
const expected = ["/", "/about", "/projects", "/launches", "/contact", ...expectedProjects.map((slug) => `/projects/${slug}`)]
const get = async (path, headers = {}) => {
  if (staticMode) {
    const file = path === "/" ? "index.html" : path.slice(1) + (path.endsWith(".xml") || path.endsWith(".txt") ? ".body" : ".html")
    return new Response(await readFile(join(".next", "server", "app", file), "utf8"))
  }
  return fetch(new URL(path, origin), {
    redirect: "manual",
    headers: { "User-Agent": "Googlebot", ...headers },
  })
}
const attribute = (tag, name) => tag.match(new RegExp(`\\b${name}="([^"]*)"`, "i"))?.[1]
const tags = (html, tag) => [...html.matchAll(new RegExp(`<${tag}\\b[^>]*>`, "gi"))].map((match) => match[0])
const meta = (html, name) => tags(html, "meta").find((tag) => attribute(tag, "name") === name || attribute(tag, "property") === name)

const sitemapResponse = await get("/sitemap.xml")
assert.equal(sitemapResponse.status, 200, "Sitemap response")
const sitemap = await sitemapResponse.text()
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1])
assert.deepEqual([...urls].sort(), expected.map((path) => canonical + path).sort(), "Sitemap public route set")
const robotsResponse = await get("/robots.txt")
assert.equal(robotsResponse.status, 200, "robots.txt response")
assert.match(await robotsResponse.text(), /Sitemap:\s*https:\/\/www\.romanhancel\.com\/sitemap\.xml/i)

const titles = new Set()
const descriptions = new Set()
const htmlByPath = new Map()
for (const path of expected) {
  const response = await get(path)
  assert.equal(response.status, 200, `${path}: response`)
  const html = await response.text()
  htmlByPath.set(path, html)
  const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]
  const description = attribute(meta(html, "description") || "", "content")
  assert.ok(title && !titles.has(title), `${path}: title present and unique`)
  assert.ok(description && !descriptions.has(description), `${path}: description present and unique`)
  titles.add(title)
  descriptions.add(description)
  const canonicals = tags(html, "link").filter((tag) => attribute(tag, "rel") === "canonical")
  assert.equal(canonicals.length, 1, `${path}: one canonical`)
  // Next normalizes the root canonical to the bare origin; both forms
  // serialize to the same root URL when parsed.
  assert.equal(new URL(attribute(canonicals[0], "href")).href, canonical + path, `${path}: canonical URL`)
  assert.equal(new URL(attribute(meta(html, "og:url") || "", "content")).href, canonical + path, `${path}: OG URL`)
  assert.ok(meta(html, "og:image"), `${path}: OG image`)
  assert.ok(meta(html, "twitter:card"), `${path}: Twitter card`)
  assert.ok(!/noindex/i.test(attribute(meta(html, "robots") || "", "content") || ""), `${path}: indexable`)
  assert.equal(tags(html, "h1").length, 1, `${path}: exactly one H1`)
  const schemas = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].flatMap((match) => JSON.parse(match[1])["@graph"] || [])
  assert.ok(schemas.length, `${path}: parseable JSON-LD graph`)
  if (path !== "/") {
    const breadcrumbs = schemas.find((item) => item["@type"] === "BreadcrumbList")
    assert.ok(breadcrumbs?.name && breadcrumbs?.["@id"], `${path}: named breadcrumb list`)
    assert.equal(breadcrumbs["@id"], canonical + path + "#breadcrumbs")
    assert.ok(breadcrumbs.itemListElement.length >= 2, `${path}: breadcrumb list length`)
    for (const [index, item] of breadcrumbs.itemListElement.entries()) {
      assert.equal(item["@type"], "ListItem", `${path}: valid breadcrumb type`)
      assert.equal(item.position, index + 1, `${path}: consecutive breadcrumb positions`)
      assert.ok(item.name?.trim(), `${path}: nonempty breadcrumb name`)
      assert.ok(expected.map((route) => canonical + route).includes(item.item), `${path}: canonical public breadcrumb target`)
    }
    assert.equal(breadcrumbs.itemListElement[0].item, canonical + "/", `${path}: starts with homepage`)
    assert.equal(breadcrumbs.itemListElement.at(-1).item, canonical + path, `${path}: final breadcrumb is the current page`)
  }
  if (path.startsWith("/projects/")) {
    const software = schemas.find((item) => item["@type"] === "SoftwareApplication")
    assert.ok(software?.creator?.["@id"] === canonical + "/about#person", `${path}: shared creator identity`)
    assert.ok(schemas.find((item) => item["@type"] === "BreadcrumbList"), `${path}: breadcrumb schema`)
    assert.ok(html.includes("Technical approach"), `${path}: crawlable case study content`)
  }
  console.log(`PASS ${path}`)
}

// Check crawlable internal links and existing homepage fragments.
for (const [path, html] of htmlByPath) {
  for (const link of tags(html, "a")) {
    const href = attribute(link, "href")
    if (!href || !(href.startsWith("/") || href.startsWith("#"))) continue
    const target = new URL(href, canonical + path)
    if (target.origin !== canonical) continue
    assert.ok(!/^\/(strategy|login)(\/|$)/.test(target.pathname), `${path}: public link to private route ${href}`)
    assert.ok(htmlByPath.has(target.pathname), `${path}: unresolved internal link ${href}`)
    if (target.hash) {
      assert.ok(htmlByPath.get(target.pathname).includes(`id="${target.hash.slice(1)}"`), `${path}: unresolved fragment ${href}`)
    }
  }
}

const login = await get("/login")
assert.equal(login.status, 200)
const loginRobots = attribute(meta(await login.text(), "robots") || "", "content") || ""
assert.match(loginRobots, /noindex/i)
assert.match(loginRobots, /nofollow/i)
if (staticMode) {
  const routes = JSON.parse(await readFile(".next/routes-manifest.json", "utf8"))
  assert.ok(routes.redirects.some((rule) => rule.statusCode === 308 &&
    rule.destination === canonical + "/:path*" &&
    rule.has?.some((condition) => condition.type === "host" && condition.value === "romanhancel.com")),
  "Permanent canonical host redirect is present in the build manifest")
  for (const source of ["/strategy/:path*", "/login/:path*"]) {
    assert.ok(routes.headers.some((rule) => rule.source === source &&
      rule.headers.some((header) => header.key.toLowerCase() === "x-robots-tag" && /noindex.*nofollow/i.test(header.value))),
    `${source}: noindex/nofollow header is present in the build manifest`)
  }
  const prerender = JSON.parse(await readFile(".next/prerender-manifest.json", "utf8"))
  assert.equal(prerender.dynamicRoutes["/projects/[slug]"].fallback, false, "Unknown project slugs are not generated")
  console.log(`Static SEO checks passed for ${expected.length} public pages, login noindex, and canonical redirect configuration. Run HTTP mode to check runtime headers and status codes.`)
} else {
  assert.match(login.headers.get("x-robots-tag") || "", /noindex/i)
  assert.match(login.headers.get("x-robots-tag") || "", /nofollow/i)
  const strategy = await get("/strategy")
  assert.ok([302, 307, 308].includes(strategy.status), "Unauthenticated strategy redirects")
  assert.match(strategy.headers.get("location") || "", /\/login/)
  assert.match(strategy.headers.get("x-robots-tag") || "", /noindex/i)
  assert.match(strategy.headers.get("x-robots-tag") || "", /nofollow/i)
  assert.equal((await get("/projects/not-a-real-project")).status, 404)
  // A local server can simulate the apex host with the Host header. For a
  // deployed site, request the actual apex domain separately.
  if (["localhost", "127.0.0.1"].includes(origin.hostname)) {
    const apex = await get("/projects", { Host: "romanhancel.com" })
    assert.equal(apex.status, 308)
    assert.equal(apex.headers.get("location"), canonical + "/projects")
  }
  console.log(`HTTP SEO checks passed for ${expected.length} public pages and private routes.`)
}
