'use client'

import { useEffect, useRef } from 'react'
import styles from './BiennaleImageFeature.module.css'
import { imageFeatureData, finaleData } from '../_data/biennaleData'

const imageMap = {
  blackWhite: imageFeatureData.image,
  closing: finaleData.image,
}

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

export default function BiennaleImageFeature({
  type = 'blackWhite',
  variant = 'parallax',
  image,
}) {
  const sectionRef = useRef(null)
  const layerRef = useRef(null)

  const selectedImage = image ?? imageMap[type] ?? imageFeatureData.image
  const isParallax = variant === 'parallax'

  useEffect(() => {
    if (!isParallax) return

    const section = sectionRef.current
    const layer = layerRef.current

    if (!section || !layer) return

    let frameId = null

    const update = () => {
      const rect = section.getBoundingClientRect()
      const viewportHeight = window.innerHeight || 1

      const progress = clamp(
        (viewportHeight - rect.top) / (viewportHeight + rect.height),
        0,
        1
      )

      const maxShift = window.innerWidth <= 640 ? 120 : 720
      const startOffset = 0
      const shift = startOffset - maxShift * progress

      layer.style.transform = `translate3d(0, ${shift}px, 0)`

      frameId = null
    }

    const requestUpdate = () => {
      if (frameId) return
      frameId = window.requestAnimationFrame(update)
    }

    update()

    window.addEventListener('scroll', requestUpdate, { passive: true })
    window.addEventListener('resize', requestUpdate)

    return () => {
      window.removeEventListener('scroll', requestUpdate)
      window.removeEventListener('resize', requestUpdate)

      if (frameId) {
        window.cancelAnimationFrame(frameId)
      }
    }
  }, [isParallax])

  if (isParallax) {
    return (
      <figure
        ref={sectionRef}
        className={`${styles.feature} ${styles.parallax}`}
        aria-label={selectedImage.alt}
      >
        <div
          ref={layerRef}
          className={styles.parallaxLayer}
          style={{ backgroundImage: `url(${selectedImage.src})` }}
        />
      </figure>
    )
  }

  return (
    <figure
      className={`${styles.feature} ${styles.static}`}
      aria-label={selectedImage.alt}
    >
      <div
        className={styles.staticLayer}
        style={{ backgroundImage: `url(${selectedImage.src})` }}
      />
    </figure>
  )
}