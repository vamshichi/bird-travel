'use client'

import { useEffect } from 'react'

export function MotionEffects() {
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      '#top, .hero, .trust-bar, main > section, .site-footer, .holiday-card, .reason-item, .business-photo, .business-copy, .review-note, .enquiry-form',
    )

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll<HTMLVideoElement>('.hero-video').forEach((video) => video.pause())
      targets.forEach((target) => target.classList.add('motion-visible'))
      return
    }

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

    return () => observer.disconnect()
  }, [])

  return null
}
