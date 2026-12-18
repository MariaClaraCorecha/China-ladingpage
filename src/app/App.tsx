import { Footer, Header } from '@/components/layout'
import { SECTIONS } from '@/config/sections'
import { ImageCredits } from '@/features/credits'
import { Hero } from '@/features/hero'

const HERO_ID = 'inicio'

export function App() {
  const firstSectionId = SECTIONS[0]?.id ?? HERO_ID

  return (
    <>
      <Header items={SECTIONS} />
      <main>
        <Hero id={HERO_ID} ctaTarget={firstSectionId} />
        {SECTIONS.map(({ id, component: SectionComponent }) => (
          <SectionComponent key={id} id={id} />
        ))}
      </main>
      <Footer>
        <ImageCredits />
      </Footer>
    </>
  )
}
