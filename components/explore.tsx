import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Explore() {
  return (
    <section className="py-12 text-center">
      <Link href="#specialties">
        <Button
          size="lg"
          className="bg-background text-foreground hover:bg-background/90 text-base px-8 group"
        >
          Explore Our Menu
          <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </Link>
    </section>
  )
}
