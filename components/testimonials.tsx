import Image from "next/image"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Aisha K.",
    role: "HR Manager",
    text: "The breakfast service is always fresh and punctual—our team loves it!",
    photo: "/professional-client-portrait.png",
    stars: 5,
  },
  {
    name: "Rohan P.",
    role: "Founder, RP Studio",
    text: "Beautiful hampers with premium finishing. Our clients were impressed.",
    photo: "/client-photo-2.png",
    stars: 5,
  },
  {
    name: "Neha S.",
    role: "Marketing Lead",
    text: "Our new website loads fast and looks amazing on mobile.",
    photo: "/client-photo-3.png",
    stars: 4,
  },
]

export function Testimonials() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {testimonials.map((t) => (
        <div key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
          <div className="flex items-center gap-3">
            <Image
              src={t.photo || "/placeholder.svg"}
              alt={`${t.name} photo`}
              width={48}
              height={48}
              className="rounded-full"
            />
            <div>
              <p className="text-sm font-semibold text-slate-900">{t.name}</p>
              <p className="text-xs text-slate-600">{t.role}</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-700">“{t.text}”</p>
          <div className="mt-4 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`h-4 w-4 ${i < t.stars ? "fill-amber-500 text-amber-500" : "text-slate-300"}`} />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
