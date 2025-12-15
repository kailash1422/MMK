import { Section } from "@/components/section"

export default function AboutPage() {
  return (
    <>
      <Section title="About MMK Services" subtitle="Built on trust, quality, and attention to detail.">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
          <p className="text-pretty text-slate-700">
            MMK Services brings together multiple offerings—Food, Gifts, IT, and Gardening—under one trusted brand. We
            focus on delivering excellent quality across categories so you can rely on a single partner.
          </p>
          <div className="mt-4 rounded-xl bg-amber-50 p-4 text-amber-800">
            <p className="text-sm font-medium">
              Highlight: All services are personally handled by me to ensure quality and trust.
            </p>
          </div>
        </div>
      </Section>
    </>
  )
}
