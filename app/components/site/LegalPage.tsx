import React from "react"
import { Section, Pill } from "./primitives"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"

// Shared layout for /privacy and /terms: same header, footer and look as the rest of the site.
export function LegalPage({ label, title, updated, intro, children }: React.PropsWithChildren<{ label: string; title: string; updated: string; intro: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <div className="relative overflow-hidden">
          <div className="grid-bg absolute inset-0 -z-10" />
          <div className="absolute left-1/2 top-[-12rem] -z-10 h-[28rem] w-[48rem] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
          <Section className="py-14 lg:py-20">
            <div className="mx-auto max-w-3xl">
              <Pill>{label}</Pill>
              <h1 className="mt-6 text-4xl font-bold leading-[1.05] sm:text-5xl">{title}</h1>
              <p className="mt-4 text-sm text-muted-foreground">Last updated: {updated}</p>
              <div className="mt-6 text-lg text-muted-foreground">{intro}</div>
            </div>
          </Section>
        </div>
        <Section className="pb-20">
          <div className="mx-auto max-w-3xl space-y-10 text-[15px] leading-relaxed text-foreground/85">{children}</div>
        </Section>
      </main>
      <Footer />
    </div>
  )
}

export function LegalSection({ id, title, children }: React.PropsWithChildren<{ id?: string; title: string }>) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="text-2xl font-bold text-foreground">{title}</h2>
      <div className="mt-4 space-y-4 [&_a]:text-primary [&_a:hover]:underline [&_li]:pl-1 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </section>
  )
}
