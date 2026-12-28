import React, { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

interface FadeUpProps {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
}

export const FadeUp: React.FC<FadeUpProps> = ({
  children,
  delay = 0,
  y = 18,
  className = '',
}) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    className={className}
  >
    {children}
  </motion.div>
)

interface HairlineDrawProps {
  className?: string
  delay?: number
}

export const HairlineDraw: React.FC<HairlineDrawProps> = ({
  className = 'h-px w-full bg-[#0B1730]/[0.10]',
  delay = 0,
}) => (
  <motion.div
    aria-hidden="true"
    initial={{ scaleX: 0 }}
    whileInView={{ scaleX: 1 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.85, delay, ease: EDITORIAL_EASE }}
    style={{ transformOrigin: 'left center' }}
    className={className}
  />
)

interface AnimatedMetricProps {
  prefix?: string
  target: number
  suffix?: string
  className?: string
}

export const AnimatedMetric: React.FC<AnimatedMetricProps> = ({
  prefix = '',
  target,
  suffix = '',
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement | null>(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const [val, setVal] = useState(0)

  useEffect(() => {
    if (!inView) return
    const duration = 900
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setVal(Math.round(eased * target))
      if (progress < 1) {
        raf = requestAnimationFrame(tick)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, target])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {inView ? val : 0}
      {suffix}
    </span>
  )
}
