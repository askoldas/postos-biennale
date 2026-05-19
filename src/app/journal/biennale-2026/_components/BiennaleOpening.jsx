import Image from 'next/image'
import styles from './BiennaleOpening.module.css'
import { openingData } from '../_data/biennaleData'

export default function BiennaleOpening() {
  return (
    <section className={styles.stage}>
      <div className={styles.opening}>
        <div className={styles.image}>
          <Image
            src={openingData.image.src}
            alt={openingData.image.alt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 42vw"
          />
        </div>

        <div className={styles.text}>
          <span className={styles.kicker}>{openingData.eyebrow}</span>
          <p>{openingData.text}</p>
        </div>
      </div>
    </section>
  )
}