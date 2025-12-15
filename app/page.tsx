import { Hero } from "@/components/hero"
import { Section } from "@/components/section"
import { ServiceTabs } from "@/components/service-tabs"
import { PortfolioGrid } from "@/components/portfolio-grid"
import { Testimonials } from "@/components/testimonials"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export default function HomePage() {
  return (
    <>
      <Hero />

      <Section
        title="Services for Every Need"
        subtitle="Food, Gifts, IT, and Gardening—personally handled for quality and trust."
      >
        <ServiceTabs />
      </Section>

      <Section title="Selected Work" subtitle="A glimpse of our hampers, breakfast menus, websites, and garden items.">
        <PortfolioGrid />
        <div className="mt-8 text-center">
          <Button asChild className="bg-teal-600 hover:bg-teal-700">
            <Link href="/portfolio">See Full Portfolio</Link>
          </Button>
        </div>
      </Section>

      <Section title="What Clients Say" subtitle="Reviews that reflect our commitment.">
        <Testimonials />
      </Section>

      <WhatsAppFloat />
    </>
  )
}
