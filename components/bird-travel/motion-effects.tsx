'use client'

import { useEffect } from 'react'

export function MotionEffects() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '.hero, .trust-bar, main > section, .site-footer, .holiday-card, .reason-item, .business-photo, .business-copy, .review-note, .enquiry-form',
    )

    const video = document.querySelector<HTMLVideoElement>('.hero-video')
    const hero = video?.closest<HTMLElement>('.hero')
    let videoFallback: number | undefined
    const revealHeroText = () => {
      hero?.classList.add('video-ready')
      if (videoFallback) window.clearTimeout(videoFallback)
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (reducedMotion) {
      video?.pause()
      revealHeroText()
      targets.forEach((target) => target.classList.add('motion-visible'))
      return
    }

    if (video && hero) {
      if (video.readyState >= HTMLMediaElement.HAVE_FUTURE_DATA) {
        revealHeroText()
      } else {
        video.addEventListener('canplay', revealHeroText, { once: true })
      }
    }

    videoFallback = window.setTimeout(revealHeroText, 5000)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('motion-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
    )

    targets.forEach((target) => {
      target.classList.add('motion-reveal')
      observer.observe(target)
    })

    return () => {
      observer.disconnect()
      if (videoFallback) window.clearTimeout(videoFallback)
      video?.removeEventListener('canplay', revealHeroText)
    }
  }, [])

  return null
}
