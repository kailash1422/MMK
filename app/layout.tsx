import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Suspense } from "react"
import { Open_Sans, Work_Sans } from "next/font/google"

const workSans = Work_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-work-sans",
})

const openSans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
})

export const metadata: Metadata = {
  title: "MMK Services – One Stop Solution for Multiple Services",
  description:
    "MMK Services offers Bulk Breakfast for Offices, Gift Packaging & Hampers, Business Website Design, and Garden Products—handled personally for quality and trust.",
  openGraph: {
    title: "MMK Services",
    description: "One Stop Solution for Multiple Services: Food, Gifts, IT, Gardening.",
    url: "https://example.com",
    siteName: "MMK Services",
    images: [
      {
        url: "/mmk-services-open-graph.png",
        width: 1200,
        height: 630,
        alt: "MMK Services",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "MMK Services",
    description: "One Stop Solution for Multiple Services: Food, Gifts, IT, Gardening.",
    images: ["/mmk-services-twitter-card.png"],
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${workSans.variable} ${openSans.variable} antialiased`}>
      <body className="font-sans">
        <Suspense fallback={<div>Loading...</div>}>
          <SiteHeader />
          <main className="min-h-screen">{children}</main>
          <SiteFooter />
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
