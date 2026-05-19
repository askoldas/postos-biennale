import Image from 'next/image'
import styles from './BiennaleArticleSection.module.css'

export default function BiennaleArticleSection({ section }) {
  const hasImage = Boolean(section.image)
  const imageLeft = section.layout === 'imageLeft'

  return (
    <section
      className={[
        styles.section,
        !hasImage ? styles.textOnly : '',
        imageLeft ? styles.imageLeft : '',
        section.imageVariant === 'portrait' ? styles.portraitSection : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {hasImage && imageLeft && (
        <div className={styles.image}>
          <Image
            src={section.image.src}
            alt={section.image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
          />
        </div>
      )}

      <div className={styles.text}>
        <span className={styles.kicker}>{section.eyebrow}</span>
        <h2>{section.title}</h2>

        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {section.highlight && (
          <blockquote className={styles.highlight}>
            {section.highlight}
          </blockquote>
        )}
      </div>

      {hasImage && !imageLeft && (
        <div className={styles.image}>
          <Image
            src={section.image.src}
            alt={section.image.alt}
            fill
            sizes="(max-width: 900px) 100vw, 48vw"
          />
        </div>
      )}
    </section>
  )
}