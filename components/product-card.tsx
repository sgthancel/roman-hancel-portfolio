import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ProductHuntStatus } from "@/components/product-hunt-status"
import type { Product } from "@/lib/products"

const chipClass = "rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground"

export function ProductCard({ product }: { product: Product }) {
  return (
    <Card className="card-highlight flex flex-col">
      <CardHeader>
        <CardTitle className="font-handwriting text-2xl">{product.name}</CardTitle>
        <CardDescription>{product.domain}</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col">
        <Image
          src={product.image}
          alt=""
          width={350}
          height={200}
          className="rounded-md mb-4 object-cover w-full aspect-video"
        />
        <p className="mb-2 font-medium leading-snug">{product.tagline}</p>
        <p className="text-sm text-muted-foreground">{product.description}</p>
        {product.builtWithOpenVerb && <p className="mt-2 text-sm text-muted-foreground">Built with OpenVerb.</p>}
        <div className="mt-auto space-y-3 pt-4">
          <ul className="flex flex-wrap gap-2" aria-label={`${product.name} platforms`}>
            {product.platforms.map((platform) => (
              <li key={platform.name}>
                {platform.href ? (
                  <a
                    href={platform.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${chipClass} inline-block underline-offset-2 hover:border-primary hover:text-primary hover:underline`}
                  >
                    {platform.name}
                  </a>
                ) : (
                  <span className={`${chipClass} inline-block`}>{platform.name}</span>
                )}
              </li>
            ))}
          </ul>
          {product.productHunt && <ProductHuntStatus product={product.name} productHunt={product.productHunt} />}
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
        <Button asChild className="w-full">
          <a href={product.url} target="_blank" rel="noopener noreferrer">
            {product.cta ?? "Visit Site"}
          </a>
        </Button>
        {product.links && (
          <div className="grid grid-cols-2 gap-2 w-full">
            {product.links.map((link) => (
              <Button key={link.href} asChild variant="outline" className="w-full">
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </Button>
            ))}
          </div>
        )}
      </CardFooter>
    </Card>
  )
}
