import styles from './BiennaleHero.module.css'
import { heroData } from '../_data/biennaleData'

export default function BiennaleHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.kicker}>{heroData.eyebrow}</span>
        <h1>{heroData.title}</h1>
        <p>{heroData.subtitle}</p>
      </div>
    </section>
  )
}