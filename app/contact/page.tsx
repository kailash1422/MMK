import { Section } from "@/components/section"
import { ContactForm } from "@/components/contact-form"
import { GoogleMap } from "@/components/google-map"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export default function ContactPage() {
  return (
    <>
      <Section title="Contact Us" subtitle="Tell us what you need—Food, Gifts, IT, or Gardening.">
        <div className="grid gap-8 md:grid-cols-2">
          <ContactForm />
          <GoogleMap />
        </div>
      </Section>
      <WhatsAppFloat />
    </>
  )
}
