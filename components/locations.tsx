import { Card } from "@/components/ui/card"
import { MapPin, Phone, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export function Locations() {
  return (
    <section id="locations" className="py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-4 max-w-3xl mx-auto">
            <p className="text-sm tracking-[0.2em] uppercase text-accent font-medium">Visit Us</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-primary text-balance">Find Us in Chennai</h2>
            <p className="text-muted-foreground leading-relaxed">
              {
                "Experience authentic South Indian cuisine at our restaurants and food courts across Tamil Nadu's capital."
              }
            </p>
          </div>

          {/* Main Location Card */}
          <Card className="p-8 md:p-12 border-2">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-3xl font-bold text-primary mb-2">Triplicane Flagship Store</h3>
                  <p className="text-muted-foreground">Our original location since 1948</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Triplicane, Chennai</p>
                      <p className="text-sm text-muted-foreground">Tamil Nadu, India</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Open Daily</p>
                      <p className="text-sm text-muted-foreground">6:00 AM - 10:00 PM</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-medium text-foreground">Contact Us</p>
                      <p className="text-sm text-muted-foreground">04428487181</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-4">
                  <Link href="https://maps.app.goo.gl/r9mCLMNWUGnh2Auv6" target="_blank" rel="noopener noreferrer">
                    <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Directions</Button>
                  </Link>
                </div>
              </div>

              <div className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden">
                <img
                  src="/triplicane-chennai-street-view-traditional-restaur.jpg"
                  alt="Triplicane Location"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Card>

          {/* Additional Info */}
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <h4 className="font-serif text-xl font-bold text-primary mb-2">Multiple Locations</h4>
              <p className="text-sm text-muted-foreground">
                Find us at various restaurants and food courts across Chennai
              </p>
            </Card>
            <Card className="p-6 text-center">
              <h4 className="font-serif text-xl font-bold text-primary mb-2">Corporate Catering</h4>
              <p className="text-sm text-muted-foreground">
                Bringing authentic flavors to your events and offices since 2006
              </p>
            </Card>
            <Card className="p-6 text-center">
              <h4 className="font-serif text-xl font-bold text-primary mb-2">Food Courts</h4>
              <p className="text-sm text-muted-foreground">Quick service without compromising on authentic taste</p>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
