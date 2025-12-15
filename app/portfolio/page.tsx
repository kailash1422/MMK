import { Section } from "@/components/section"
import { PortfolioGrid } from "@/components/portfolio-grid"

export default function PortfolioPage() {
  return (
    <>
      <Section title="Portfolio" subtitle="Highlights from our recent work.">
        <PortfolioGrid />
      </Section>
    </>
  )
}
