"use client"

import type React from "react"

import { motion } from "framer-motion"

export function Section({
  title,
  subtitle,
  children,
}: {
  title?: string
  subtitle?: string
  children: React.ReactNode
}) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      {title ? (
        <div className="mb-8">
          <h2 className="text-balance text-2xl font-semibold text-slate-900 md:text-3xl">{title}</h2>
          {subtitle ? <p className="mt-2 max-w-2xl text-sm text-slate-600">{subtitle}</p> : null}
        </div>
      ) : null}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        {children}
      </motion.div>
    </section>
  )
}
