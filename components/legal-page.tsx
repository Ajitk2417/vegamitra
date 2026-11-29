import Link from 'next/link'
import { ArrowLeft, ShieldCheck } from 'lucide-react'
import { Logo } from '@/components/logo'

type LegalSection = {
  title: string
  content: string
}

type LegalPageProps = {
  title: string
  description: string
  sections: LegalSection[]
}

export function LegalPage({
  title,
  description,
  sections,
}: LegalPageProps) {
  return (
    <main className="min-h-screen bg-[#142331] text-[#C3D0DC]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-6 py-6">
          <Link href="/" aria-label="Vegamitra Home">
            <Logo />
          </Link>

          <Link
            href="/"
            className="flex items-center gap-2 text-sm text-[#38D9F5] hover:text-white"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex items-center gap-3 text-xs uppercase tracking-widest text-[#38D9F5]">
          <ShieldCheck className="size-5" />
          Legal & Compliance
        </div>

        <h1 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">
          {title}
        </h1>

        <p className="mt-6 max-w-3xl text-base leading-relaxed text-[#C3D0DC]/80">
          {description}
        </p>

        <p className="mt-5 text-xs text-[#38D9F5]">
          Pre-launch draft | November 2026
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[250px_1fr]">
          <aside className="self-start rounded-2xl border border-white/10 bg-white/[0.03] p-6 lg:sticky lg:top-8">
            <h2 className="mb-5 text-sm font-semibold text-white">
              Contents
            </h2>

            <nav aria-label="Page contents" className="space-y-4">
              {sections.map((section, index) => (
                <a
                  key={section.title}
                  href={`#section-${index + 1}`}
                  className="block text-sm leading-relaxed hover:text-[#38D9F5]"
                >
                  {index + 1}. {section.title}
                </a>
              ))}
            </nav>
          </aside>

          <article className="space-y-6">
            {sections.map((section, index) => (
              <section
                key={section.title}
                id={`section-${index + 1}`}
                className="scroll-mt-10 rounded-2xl border border-white/10 bg-white/[0.025] p-6 md:p-8"
              >
                <span className="font-mono text-xs text-[#38D9F5]">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <h2 className="mt-3 text-xl font-semibold text-white md:text-2xl">
                  {section.title}
                </h2>

                <p className="mt-4 whitespace-pre-line text-sm leading-8 text-[#C3D0DC]/85 md:text-base">
                  {section.content}
                </p>
              </section>
            ))}
          </article>
        </div>

        <div className="mt-12 rounded-2xl border border-[#38D9F5]/20 bg-[#38D9F5]/5 p-8">
          <h2 className="text-xl font-semibold text-white">
            Have a question?
          </h2>

          <p className="mt-3 text-sm leading-relaxed">
            Contact Vegamitra Technologies for questions
            regarding this policy.
          </p>

          <Link
            href="/#contact"
            className="mt-6 inline-flex rounded-full bg-[#38D9F5] px-6 py-3 text-sm font-semibold text-[#142331]"
          >
            Contact Us
          </Link>
        </div>

        <footer className="mt-12 flex flex-wrap gap-6 border-t border-white/10 pt-8 text-xs">
          <Link href="/">Home</Link>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms & Conditions</Link>
          <span>Vegamitra Technologies</span>
        </footer>
      </div>
    </main>
  )
}
