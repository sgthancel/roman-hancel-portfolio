import { ArrowUpRight } from "lucide-react"
import { formatLaunchDate, type ProductHuntStatus as Status } from "@/lib/products"

export function ProductHuntStatus({ product, productHunt }: { product: string; productHunt: Status }) {
  if (productHunt.status === "preparing") {
    return (
      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="h-2 w-2 rounded-full border border-muted-foreground" aria-hidden="true" />
        Product Hunt launch in preparation
      </p>
    )
  }

  const [latest] = productHunt.launches
  return (
    <a
      href={latest.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${product} on Product Hunt, launched ${formatLaunchDate(latest.date)}`}
      className="flex w-fit items-center gap-2 text-xs font-medium hover:underline"
    >
      <span className="h-2 w-2 rounded-full bg-[#DA552F]" aria-hidden="true" />
      Launched on Product Hunt · {formatLaunchDate(latest.date)}
      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
    </a>
  )
}
