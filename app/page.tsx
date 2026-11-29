import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { Hero } from '@/components/sections/hero'
import { Intro } from '@/components/sections/intro'
import { Services } from '@/components/sections/services'
import { Statement } from '@/components/sections/statement'
import { Solutions } from '@/components/sections/solutions'
import { Process } from '@/components/sections/process'
import { Projects } from '@/components/sections/projects'
import { TechStack } from '@/components/sections/tech-stack'
import { Why } from '@/components/sections/why'
import { About } from '@/components/sections/about'
import { Cta } from '@/components/sections/cta'

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Intro />
        <Services />
        <Statement />
        <Solutions />
        <Process />
        <Projects />
        <TechStack />
        <Why />
        <About />
        <Cta />
      </main>
      <SiteFooter />
    </>
  )
}
