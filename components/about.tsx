import { Card } from "@/components/ui/card"
import { Clock, Users, Award } from "lucide-react"

export function About() {
  const stats = [
    {
      icon: Clock,
      value: "75+",
      label: "Years of Tradition",
    },
    {
      icon: Users,
      value: "4",
      label: "Generations",
    },
    {
      icon: Award,
      label: "Legendary Taste",
      value: "#1",
    },
  ]

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="space-y-6">
              <div className="space-y-3">
                <p className="text-sm tracking-[0.2em] uppercase text-accent font-medium">Our Story</p>
                <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary text-balance">
                  Preserving Authentic South Indian Cuisine
                </h2>
              </div>

              <div className="space-y-4 text-foreground/80 leading-relaxed">
                <p>
                  {
                    "Founded in 1948 by Mr. Jaggilal Gupta, Ratna Cafe has been a cornerstone of Chennai's culinary landscape for over seven decades. What started as a modest establishment in Triplicane has grown into one of the city's most beloved restaurant chains."
                  }
                </p>
                <p>
                  Our journey spans four generations of the Gupta family, each committed to maintaining the authentic
                  taste and quality that has made our sambar-idly legendary across Tamil Nadu.
                </p>
                <p>
                  Today, under the leadership of Lokesh Gupta, we continue to honor our heritage while expanding our
                  reach through restaurants, food courts, and corporate catering services.
                </p>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-1 gap-4">
              {stats.map((stat, index) => (
                <Card key={index} className="p-6 border-2 hover:border-primary transition-colors">
                  <div className="flex flex-col items-center text-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="text-3xl font-bold text-primary font-serif">{stat.value}</p>
                      <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
