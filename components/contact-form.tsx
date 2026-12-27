import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export function ContactForm() {
  return (
    <form className="space-y-4" action="https://formspree.io/f/mgvkoadq" method="POST">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          <span>Name</span><Input name="name" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="space-y-2 text-sm font-medium">
          <span>Email</span><Input name="email" type="email" autoComplete="email" placeholder="Your email" required />
        </label>
      </div>
      <label className="block space-y-2 text-sm font-medium">
        <span>Message</span><Textarea name="message" placeholder="Your message" className="min-h-[150px]" required />
      </label>
      <Button type="submit" className="w-full">Send message</Button>
    </form>
  )
}
