"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
          <span
            className="inline-block h-7 w-7 rounded-lg bg-gradient-to-br from-teal-500 to-teal-600"
            aria-hidden="true"
          />
          <span className="text-lg font-semibold tracking-tight text-slate-900">MMK Services</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link className="text-sm text-slate-700 hover:text-teal-600" href="/about">
            About
          </Link>
          <Link className="text-sm text-slate-700 hover:text-teal-600" href="/services">
            Services
          </Link>
          <Link className="text-sm text-slate-700 hover:text-teal-600" href="/portfolio">
            Portfolio
          </Link>
          <Link className="text-sm text-slate-700 hover:text-teal-600" href="/contact">
            Contact
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button asChild className="bg-teal-600 hover:bg-teal-700">
            <Link href="/services">Explore Our Services</Link>
          </Button>
        </div>
      </div>
    </header>
  )
}
