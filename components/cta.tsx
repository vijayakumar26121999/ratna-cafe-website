import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Cta() {
  return (
    <section id="cta" className="py-24 bg-tertiary">
      <div className="container mx-auto px-4 text-center">
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-4">
          Order Online
        </h2>
        <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-8">
          Craving our famous sambar-idly? Get it delivered to your doorstep.
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="https://www.zomato.com/chennai/ratna-cafe-triplicane/order"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              className="bg-white hover:bg-red-500 hover:text-white text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded shadow"
            >
              Order on Zomato
            </Button>
          </Link>
          <Link
            href="https://www.swiggy.com/city/chennai/ratna-cafe-estd-1948-triplicane-royapettah-rest12615?utm_source=GooglePlaceOrder&utm_campaign=GoogleMap&is_retargeting=true&media_source=GooglePlaceOrder"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              className="bg-white hover:bg-orange-500 hover:text-white text-gray-800 font-semibold py-2 px-4 border border-gray-400 rounded shadow"
            >
              Order on Swiggy
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
