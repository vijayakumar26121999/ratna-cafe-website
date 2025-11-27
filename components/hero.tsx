import { ArrowRight } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/90 via-primary/70 to-accent/80 mix-blend-multiply z-10" />
        <img src="/traditional-south-indian-restaurant-interior-warm-.jpg" alt="Ratna Cafe Interior" className="w-full h-full object-cover" />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center text-primary-foreground">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="space-y-4">
            <p className="text-sm md:text-base tracking-[0.3em] uppercase font-medium opacity-90">Since 1948</p>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-balance leading-[1.1]">
              A Legacy of
              <br />
              Authentic Flavors
            </h1>
          </div>

          <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto text-pretty leading-relaxed">
            {
              "Experience 75+ years of culinary tradition at Chennai's beloved Triplicane Ratna Cafe, where every dish tells a story of heritage and taste."
            }
          </p>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20">
        <div className="flex flex-col items-center gap-2 text-primary-foreground/70">
          <span className="text-xs tracking-wider uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-primary-foreground/30 animate-pulse" />
        </div>
      </div>
    </section>
  )
}
