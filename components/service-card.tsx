"use client"

import type React from "react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import Image from "next/image"

export function ServiceCard({
  title,
  description,
  icon,
  imageQuery,
  className,
}: {
  title: string
  description: string
  icon?: React.ReactNode
  imageQuery?: string
  className?: string
}) {
  return (
    <Card
      className={cn(
        "group overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-lg transition-all hover:shadow-xl",
        className,
      )}
    >
      <CardHeader className="flex flex-row items-center gap-3 pb-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">{icon}</div>
        <CardTitle className="text-base">{title}</CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="relative mb-3 aspect-[16/9] w-full overflow-hidden rounded-xl">
          <Image
            src={`/abstract-geometric-shapes.png?height=360&width=640&query=${encodeURIComponent(imageQuery || title)}`}
            fill
            alt={title}
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>
        <p className="text-sm text-slate-600">{description}</p>
      </CardContent>
    </Card>
  )
}
