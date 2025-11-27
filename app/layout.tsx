import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-serif" })
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Ratna Cafe | Authentic South Indian Cuisine Since 1948",
  description:
    "Experience 75+ years of culinary tradition at Triplicane Ratna Cafe. Famous for our legendary sambar-idly and authentic South Indian flavors in Chennai.",
  generator: "v0.app",
  keywords: [
    "Ratna Cafe",
    "South Indian Restaurant",
    "Chennai Food",
    "Triplicane",
    "Idly",
    "Sambar",
    "Authentic South Indian",
  ],
  icons: {
    icon: "/images/ratna-cafe-logo.png",
  },
}

export const viewport = {
  themeColor: "#6B2E1F",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">

      <head>
        {/* Force refresh → scroll to top */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if ('scrollRestoration' in history) {
                history.scrollRestoration = 'manual';
                window.scrollTo(0,0);
              }
            `,
          }}
        />
      </head>

      <body className={`${inter.className} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
