import styles from './BiennaleAttentionSection.module.css'
import { attentionSectionData } from '../_data/biennaleData'

export default function BiennaleAttentionSection() {
  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.kicker}>{attentionSectionData.eyebrow}</span>
          <h2>{attentionSectionData.title}</h2>

          {attentionSectionData.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <blockquote>{attentionSectionData.highlight}</blockquote>
      </div>
    </section>
  )
}