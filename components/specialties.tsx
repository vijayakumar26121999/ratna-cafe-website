import { Card } from "@/components/ui/card"

export function Specialties() {
  const dishes = [
    {
      name: "Sambar Idly",
      description: "Our legendary soft idlies served with aromatic sambar - the dish that made us famous",
      image: "/south-indian-idli-sambar-traditional-plating.jpg",
    },
    {
      name: "Masala Dosa",
      description: "Crispy golden dosa filled with spiced potato masala, served with chutneys",
      image: "/masala-dosa-crispy-traditional-south-indian.jpg",
    },
    {
      name: "Filter Coffee",
      description: "Authentic South Indian filter coffee, perfectly brewed to accompany your meal",
      image: "/south-indian-filter-coffee-traditional-tumbler.jpg",
    },
    {
      name: "Pongal",
      description: "Comforting rice and lentil dish tempered with pepper, cumin, and ghee",
      image: "/ven-pongal-south-indian-breakfast.jpg",
    },
  ]

  return (
    <section id="specialties" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <p className="text-sm tracking-[0.2em] uppercase text-accent font-medium">Our Specialties</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary text-balance">
              Signature Dishes That Define Us
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Each dish is prepared using time-honored recipes and the finest ingredients, maintaining the authentic
              taste that has delighted generations.
            </p>
          </div>

          {/* Dishes Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            {dishes.map((dish, index) => (
              <Card key={index} className="overflow-hidden group hover:shadow-xl transition-all duration-300">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dish.image || "/placeholder.svg"}
                    alt={dish.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="p-6 space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-primary">{dish.name}</h3>
                  <p className="text-muted-foreground leading-relaxed">{dish.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
