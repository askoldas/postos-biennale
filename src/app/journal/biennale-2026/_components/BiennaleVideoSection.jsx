import styles from './BiennaleVideoSection.module.css'
import { videoSectionData } from '../_data/biennaleData'

export default function BiennaleVideoSection() {
  return (
    <section className={styles.section}>
      <div className={styles.text}>
        <span className={styles.kicker}>{videoSectionData.eyebrow}</span>
        <h2>{videoSectionData.title}</h2>

        {videoSectionData.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <div className={styles.videoWrap}>
        <video controls playsInline preload="metadata">
          <source
            src={videoSectionData.video.src}
            type={videoSectionData.video.type}
          />
        </video>
      </div>
    </section>
  )
}