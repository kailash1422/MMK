import Image from "next/image"

const projects = [
  { title: "Corporate Breakfast Menu", query: "corporate breakfast menu set" },
  { title: "Festive Gift Hampers", query: "festive luxury gift hamper" },
  { title: "Business Website UI", query: "website mockup business landing" },
  { title: "Garden Starter Kit", query: "garden starter kit plants seeds" },
  { title: "Premium Packaging", query: "premium packaging boxes ribbons" },
  { title: "Responsive Web Design", query: "responsive website mockups" },
]

export function PortfolioGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <figure key={p.title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src={`/abstract-geometric-shapes.png?height=400&width=640&query=${encodeURIComponent(p.query)}`}
              alt={p.title}
              fill
              className="object-cover"
            />
          </div>
          <figcaption className="p-4 text-sm text-slate-800">{p.title}</figcaption>
        </figure>
      ))}
    </div>
  )
}
