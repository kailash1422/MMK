import { Section } from "@/components/section"
import { ServiceTabs } from "@/components/service-tabs"

export default function ServicesPage() {
  return (
    <>
      <Section title="Our Services" subtitle="Choose a category to explore more.">
        <ServiceTabs />
      </Section>
    </>
  )
}
