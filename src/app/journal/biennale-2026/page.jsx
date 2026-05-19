import styles from './page.module.css'

import {
  BiennaleOpening,
  BiennaleHero,
  BiennaleImageFeature,
  BiennaleIntro,
  BiennaleVideoSection,
  BiennaleAttentionSection,
  BiennaleArticleSection,
  BiennaleFinale,
} from './_components'

import { articleSections } from './_data/biennaleData'

export const metadata = {
  title: 'Биеннале 2026 — новая архитектура человеческого восприятия',
  description:
    'Обзор Венецианской биеннале 2026: современное искусство, внимание, память и новая архитектура восприятия.',
}

export default function BiennalePage() {
  return (
    <main className={styles.page}>
      <BiennaleOpening />

      <div className={styles.articleStack}>
      <BiennaleHero />
      <BiennaleImageFeature type="blackWhite" />
      <BiennaleIntro />
      <BiennaleVideoSection />
      <BiennaleAttentionSection />

      {articleSections.map((section) => (
        <BiennaleArticleSection key={section.id} section={section} />
      ))}

      <BiennaleFinale />
      </div>
    </main>
  )
}