import Image from 'next/image'
import styles from './BiennaleIntro.module.css'
import { introData, quoteFeatureData } from '../_data/biennaleData'

export default function BiennaleIntro() {
  const [firstParagraph, ...restParagraphs] = introData.paragraphs

  return (
    <section className={styles.intro}>
      {firstParagraph && <p>{firstParagraph}</p>}

      <blockquote>{quoteFeatureData.quote}</blockquote>

      <figure className={styles.image}>
        <Image
          src={quoteFeatureData.image.src}
          alt={quoteFeatureData.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 620px"
        />
      </figure>

      {restParagraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </section>
  )
}