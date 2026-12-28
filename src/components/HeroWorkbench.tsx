import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { EDITORIAL_EASE } from './MotionPrimitives'
import { useLanguage } from '../i18n/useLanguage'

interface HeroWorkbenchProps {
  onOpenDemo: () => void
}

export const HeroWorkbench: React.FC<HeroWorkbenchProps> = ({ onOpenDemo }) => {
  const { t } = useLanguage()
  const copy = t.hero
  const artRef = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: artRef,
    offset: ['start end', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], [-14, 24])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.0])

  return (
    <section className="bg-white px-2 sm:px-3">
      <div className="grain-light relative overflow-hidden rounded-b-[24px] sm:rounded-b-[32px] bg-[#FAF9F6] pt-28 sm:pt-36">
        {/* Pangram-style crisp staggered mount reveal */}
        <div className="relative z-10 mx-auto max-w-4xl px-5 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.55, delay: 0.05, ease: EDITORIAL_EASE }}
          >
            <a
              href="#results"
              className="group inline-flex items-center gap-2 rounded-full border border-[#0B1730]/[0.10] bg-white/90 px-3.5 py-1 text-[12.5px] text-[#566073] transition-colors hover:border-[#0B1730]/25 hover:text-[#0B1730]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#002A69] opacity-45" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#002A69]" />
              </span>
              <span>{copy.pill}</span>
              <ArrowRight className="h-3 w-3 shrink-0 text-[#868F9E] transition-transform group-hover:translate-x-0.5" />
            </a>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18, filter: 'blur(5px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.68, delay: 0.14, ease: EDITORIAL_EASE }}
            className="mt-7 text-[44px] sm:text-[62px] lg:text-[74px] font-light leading-[1.03] tracking-[-0.045em] text-[#0B1730] text-balance"
          >
            {copy.prefix}
            <motion.span
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.28, ease: EDITORIAL_EASE }}
              className="inline-block rounded-[10px] bg-[#D2FF71] px-2.5 sm:px-3.5 py-0.5 font-normal text-[#0B1730]"
            >
              {copy.highlight}
            </motion.span>
            {copy.suffix}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.62, delay: 0.26, ease: EDITORIAL_EASE }}
            className="mx-auto mt-6 max-w-lg text-[17px] sm:text-[19px] font-light leading-[1.55] text-[#566073] text-balance"
          >
            {copy.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36, ease: EDITORIAL_EASE }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <button
              type="button"
              onClick={onOpenDemo}
              className="group inline-flex h-12 items-center gap-2 rounded-full bg-[#0B1730] px-6 text-[14.5px] font-medium text-white transition-all hover:bg-[#002A69] active:scale-[0.98] cursor-pointer"
            >
              {copy.primary}
              <ArrowRight className="h-3.5 w-3.5 text-[#D2FF71] transition-transform group-hover:translate-x-0.5" />
            </button>

            <a
              href="#product"
              className="inline-flex h-12 items-center rounded-full border border-[#0B1730]/[0.14] bg-white px-6 text-[14.5px] font-normal text-[#0B1730] transition-colors hover:border-[#0B1730]/35"
            >
              {copy.secondary}
            </a>
          </motion.div>
        </div>

        {/* Full-bleed painterly Propin industrial cityscape with scroll parallax & pins */}
        <div ref={artRef} className="relative z-10 mt-4 sm:mt-6 w-full overflow-hidden">
          <div className="relative mx-auto max-w-[1440px]">
            <motion.img
              src="/art/cityscape-horizon.webp"
              alt={copy.imageAlt}
              fetchPriority="high"
              decoding="async"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.22, ease: EDITORIAL_EASE }}
              style={{ y: imageY, scale: imageScale }}
              className="w-full h-[220px] sm:h-[340px] lg:h-[420px] object-cover object-bottom select-none will-change-transform"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#FAF9F6] to-transparent"
            />

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.55, delay: 0.55, ease: EDITORIAL_EASE },
                scale: { duration: 0.55, delay: 0.55, ease: EDITORIAL_EASE },
                y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.1 },
              }}
              className="hidden md:flex items-center gap-2 absolute left-[14%] bottom-[44%] rounded-full bg-[#0B1730]/92 px-3 py-1.5 text-[11.5px] text-white backdrop-blur-sm shadow-lg"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D2FF71] opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D2FF71]" />
              </span>
              <span className="font-mono text-[#D2FF71]">94</span>
              <span className="text-white/90">{copy.pin1Text}</span>
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: [0, -5, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.55, delay: 0.72, ease: EDITORIAL_EASE },
                scale: { duration: 0.55, delay: 0.72, ease: EDITORIAL_EASE },
                y: { duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
              }}
              className="hidden md:flex items-center gap-2 absolute left-[46%] bottom-[52%] rounded-full bg-[#0B1730]/92 px-3 py-1.5 text-[11.5px] text-white backdrop-blur-sm shadow-lg"
            >
              <span className="h-2 w-2 rounded-full bg-[#D2FF71]" />
              <span className="text-white/90">{copy.pin2Text}</span>
            </motion.div>

            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, y: [0, -4, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.55, delay: 0.88, ease: EDITORIAL_EASE },
                scale: { duration: 0.55, delay: 0.88, ease: EDITORIAL_EASE },
                y: { duration: 5.8, repeat: Infinity, ease: 'easeInOut', delay: 1.8 },
              }}
              className="hidden lg:flex items-center gap-2 absolute right-[12%] bottom-[38%] rounded-full bg-[#0B1730]/92 px-3 py-1.5 text-[11.5px] text-white backdrop-blur-sm shadow-lg"
            >
              <span className="h-2 w-2 rounded-full bg-[#D2FF71]" />
              <span className="text-white/90">{copy.pin3Text}</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
