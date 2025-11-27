export function Heritage() {
  const timeline = [
    {
      year: "1948",
      title: "The Beginning",
      description:
        "Mr. Jaggilal Gupta establishes Ratna Cafe in Triplicane, Chennai, bringing authentic North Indian hospitality to South Indian cuisine.",
    },
    {
      year: "2002",
      title: "New Generation",
      description:
        "Rajendra Gupta takes over the business and begins expanding beyond the flagship Triplicane location.",
    },
    {
      year: "2006",
      title: "Corporate Catering",
      description:
        "Ratna Cafe enters institutional and corporate catering, bringing authentic flavors to offices and events.",
    },
    {
      year: "2012",
      title: "Fourth Generation",
      description:
        "Lokesh Gupta assumes leadership, modernizing operations while preserving traditional recipes and values.",
    },
  ]

  return (
    <section id="heritage" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <p className="text-sm tracking-[0.2em] uppercase text-accent font-medium">Our Heritage</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary text-balance">
              Four Generations of Excellence
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              {"A family legacy built on passion, tradition, and an unwavering commitment to authentic taste."}
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-px" />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <div
                  key={index}
                  className={`relative grid md:grid-cols-2 gap-8 ${
                    index % 2 === 0 ? "md:text-right" : "md:flex-row-reverse"
                  }`}
                >
                  {/* Content */}
                  <div className={`${index % 2 === 0 ? "md:pr-12" : "md:col-start-2 md:pl-12"} pl-8 md:pl-0`}>
                    <div className="space-y-3">
                      <div className="inline-block px-4 py-1 bg-primary text-primary-foreground rounded-full text-sm font-semibold">
                        {item.year}
                      </div>
                      <h3 className="font-serif text-2xl font-bold text-primary">{item.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{item.description}</p>
                    </div>
                  </div>

                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-primary rounded-full border-4 border-background md:-translate-x-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
