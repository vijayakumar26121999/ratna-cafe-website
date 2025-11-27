import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Specialties } from "@/components/specialties"
import { Heritage } from "@/components/heritage"
import { Locations } from "@/components/locations"
import { Cta } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Specialties />
      <Heritage />
      <Locations />
      <Cta />
      <Footer />
    </main>
  )
}
