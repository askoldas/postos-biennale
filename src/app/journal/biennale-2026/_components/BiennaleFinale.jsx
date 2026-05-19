import styles from './BiennaleFinale.module.css'
import { finaleData } from '../_data/biennaleData'
import BiennaleImageFeature from './BiennaleImageFeature'

export default function BiennaleFinale() {
  return (
    <section className={styles.finale}>
      <div className={styles.content}>
        <span className={styles.kicker}>{finaleData.eyebrow}</span>

        <h2>{finaleData.title}</h2>

        <p className={styles.intro}>{finaleData.intro}</p>

        <div className={styles.questions}>
          {finaleData.questions.map((question) => (
            <p key={question}>{question}</p>
          ))}
        </div>
      </div>

      <BiennaleImageFeature type="closing" variant="parallax" />

      <div className={styles.content}>
        <blockquote>{finaleData.quote}</blockquote>
      </div>
    </section>
  )
}