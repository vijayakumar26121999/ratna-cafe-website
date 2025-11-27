import Image from "next/image"
import Link from "next/link"
import { Instagram, Mail } from "lucide-react"

export function Footer() {
  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/ratnacafeindia/",
      icon: Instagram,
    },
    {
      name: "Email",
      href: "mailto:info@ratnacafe.com",
      icon: Mail,
    },
  ]

  const quickLinks = [
    { name: "About Us", href: "#about" },
    { name: "Menu", href: "#specialties" },
    { name: "Our Heritage", href: "#heritage" },
    { name: "Locations", href: "#locations" },
  ]

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative w-16 h-16">
                <Image
                  src="/images/ratna-cafe-logo.png"
                  alt="Ratna Cafe"
                  fill
                  className="object-contain brightness-0 invert"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold">Ratna Cafe</span>
                <span className="text-sm tracking-wider opacity-80">TRIPLICANE</span>
              </div>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed max-w-md">
              {
                "Serving authentic South Indian cuisine with passion and tradition since 1948. A legacy of taste that spans four generations."
              }
            </p>
            <div className="flex gap-4">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 hover:text-primary-foreground transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-lg font-bold mb-4">Contact</h3>
            <div className="space-y-2 text-sm text-primary-foreground/80">
              <p>Triplicane, Chennai</p>
              <p>Tamil Nadu, India</p>
              <p className="pt-2">Open Daily: 6 AM - 10 PM</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Ratna Cafe. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="hover:text-primary-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
