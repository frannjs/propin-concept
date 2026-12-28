import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { EDITORIAL_EASE, FadeUp } from './MotionPrimitives'
import { useLanguage } from '../i18n/useLanguage'

interface FieldOsBentoProps {
  onOpenDemo: () => void
}

type CompTab = 'crm' | 'salesforce'

const CAPABILITY_PINS: Record<string, { left: string; top: string }> = {
  territory: { left: '13%', top: '39%' },
  routes: { left: '50%', top: '50%' },
  capture: { left: '70%', top: '37%' },
  coaching: { left: '86%', top: '65%' },
}

export const FieldOsBento: React.FC<FieldOsBentoProps> = ({ onOpenDemo }) => {
  const [activeCap, setActiveCap] = useState(0)
  const [paused, setPaused] = useState(false)
  const [compTab, setCompTab] = useState<CompTab>('crm')
  const { t, withLangUrl } = useLanguage()

  const platform = t.platform
  const comparison = t.comparison
  const capabilities = platform.capabilities
  const rows = compTab === 'crm' ? comparison.vsCrm : comparison.vsSalesforce

  // Gentle auto-advance across the 4 platform capabilities unless user interacts/hovers
  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      setActiveCap((prev) => (prev + 1) % capabilities.length)
    }, 5500)
    return () => window.clearInterval(timer)
  }, [paused, capabilities.length])

  const currentCap = capabilities[activeCap]
  const currentPin = CAPABILITY_PINS[currentCap.id] ?? { left: '13%', top: '39%' }

  return (
    <>
      {/* SECTION A: INSIDE THE PLATFORM (Animated capability switcher + animated route-print) */}
      <section id="product" className="bg-white py-20 sm:py-24 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#868F9E]">
                {platform.eyebrow}
              </p>
              <h2 className="mt-3 text-[36px] sm:text-[50px] font-light leading-[1.06] tracking-[-0.04em] text-[#0B1730]">
                {platform.heading}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-5 text-[14px]">
              <a
                href={withLangUrl('https://www.propin.ai/demo')}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 font-medium text-[#002A69] hover:underline"
              >
                {platform.productTour}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={withLangUrl('https://www.propin.ai/sample-report')}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-[#566073] hover:text-[#0B1730]"
              >
                {platform.sampleReport}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={withLangUrl('https://www.propin.ai/rutas')}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-[#566073] hover:text-[#0B1730]"
              >
                {platform.freeRoutePlanner}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </FadeUp>

          <div
            className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            {/* Left: Sculpted rounded capability cards — zero hairline lines */}
            <FadeUp delay={0.08} className="lg:col-span-6">
              <div className="space-y-3">
                {capabilities.map((cap, idx) => {
                  const open = idx === activeCap
                  return (
                    <button
                      key={cap.id}
                      type="button"
                      onClick={() => {
                        setActiveCap(idx)
                        setPaused(true)
                      }}
                      className={`relative w-full text-left rounded-[20px] px-6 py-5 overflow-hidden transition-all duration-300 cursor-pointer group ${
                        open
                          ? 'bg-[#F7F6F1] ring-1 ring-[#0B1730]/[0.06]'
                          : 'bg-[#FAF9F6]/70 hover:bg-[#F7F6F1] ring-1 ring-[#0B1730]/[0.04]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-[11.5px] transition-colors ${
                            open ? 'text-[#002A69] font-medium' : 'text-[#868F9E]'
                          }`}
                        >
                          {cap.num}
                        </span>
                        <div className="flex-1">
                          <h3
                            className={`text-[19px] sm:text-[20px] font-light tracking-[-0.025em] transition-colors ${
                              open ? 'text-[#0B1730]' : 'text-[#566073] group-hover:text-[#0B1730]'
                            }`}
                          >
                            {cap.title}
                          </h3>

                          <AnimatePresence initial={false}>
                            {open && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.36, ease: EDITORIAL_EASE }}
                                className="overflow-hidden"
                              >
                                <p className="pt-2.5 text-[14.5px] font-light leading-[1.65] text-[#566073]">
                                  {cap.copy}
                                </p>
                                <p className="pt-3 font-mono text-[11.5px] text-[#002A69]">
                                  {cap.stat}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>

                      {/* Subtle progress bar along bottom edge of active card */}
                      {open && (
                        <motion.span
                          key={`progress-${activeCap}-${paused}`}
                          aria-hidden="true"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{
                            duration: paused ? 0.35 : 5.5,
                            ease: paused ? EDITORIAL_EASE : 'linear',
                          }}
                          style={{ transformOrigin: 'left center' }}
                          className="absolute bottom-0 left-0 h-[2px] w-full bg-[#002A69]"
                        />
                      )}
                    </button>
                  )
                })}
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mt-6 pl-1 text-[13px] text-[#868F9E]"
              >
                {platform.builtFor}
              </motion.p>
            </FadeUp>

            {/* Right: Animated Swiss risograph route print with gliding live route marker */}
            <FadeUp delay={0.14} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[22px] bg-[#F7F6F1] ring-1 ring-[#0B1730]/[0.05]">
                <motion.img
                  src="/art/route-print.webp"
                  alt={platform.routeImageAlt}
                  loading="lazy"
                  decoding="async"
                  animate={{
                    scale: 1 + activeCap * 0.008,
                  }}
                  transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
                  className="w-full h-auto block will-change-transform"
                />

                {/* Animated live route marker gliding along the risograph waypoints */}
                <motion.div
                  aria-hidden="true"
                  animate={{ left: currentPin.left, top: currentPin.top }}
                  transition={{ type: 'spring', stiffness: 165, damping: 24 }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
                >
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${currentCap.id}-${currentCap.pinLabel}`}
                      initial={{ opacity: 0, y: 6, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.95 }}
                      transition={{ duration: 0.26, ease: EDITORIAL_EASE }}
                      className="mb-2 whitespace-nowrap rounded-full bg-[#0B1730]/94 px-3 py-1 font-mono text-[10.5px] text-white shadow-lg backdrop-blur-xs"
                    >
                      {currentCap.pinLabel}
                    </motion.span>
                  </AnimatePresence>
                  <span className="relative flex h-4 w-4">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0B1730] opacity-45" />
                    <span className="relative inline-flex h-4 w-4 rounded-full bg-[#D2FF71] ring-[2.5px] ring-[#0B1730]" />
                  </span>
                </motion.div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 rounded-[14px] bg-[#F7F6F1] px-4 py-3 text-[13px]">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${currentCap.num}-${platform.liveOsLabel}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                    className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#002A69]"
                  >
                    {currentCap.num} · {platform.liveOsLabel}
                  </motion.span>
                </AnimatePresence>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="font-medium text-[#0B1730] hover:text-[#002A69] cursor-pointer"
                >
                  {platform.walkthroughCta}
                </button>
              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* SECTION B: PROPIN + YOUR CRM (Sculpted rounded dark slab on white canvas) */}
      <section id="comparison" className="bg-white px-2 sm:px-3 scroll-mt-20">
        <div className="grain-dark relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#060D1C] py-22 sm:py-28 text-white">
          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <FadeUp className="lg:col-span-6">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#D2FF71]">
                  {comparison.eyebrow}
                </p>
                <h2 className="mt-3 text-[36px] sm:text-[48px] font-light leading-[1.06] tracking-[-0.04em] text-white text-balance">
                  {comparison.headingPrefix}
                  <span className="text-[#D2FF71]">{comparison.headingHighlight}</span>
                </h2>
                <p className="mt-5 text-[15.5px] font-light leading-[1.65] text-[#A2B0C4]">
                  {comparison.sub}
                </p>

                {/* Stepped tonal stack echoing the 3 physical planes — zero lines, zero gimmicks */}
                <div className="mt-9 space-y-2">
                  {comparison.stackLayers.map((layer) => {
                    const surface =
                      layer.tier === 'top'
                        ? 'bg-[#F7F6F1] text-[#0B1730]'
                        : layer.tier === 'mid'
                          ? 'bg-white/[0.07] text-white/90'
                          : 'bg-white/[0.035] text-white/60'

                    return (
                      <div
                        key={layer.num}
                        className={`rounded-[12px] px-5 py-3.5 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 ${surface}`}
                      >
                        <div className="flex items-baseline gap-2.5">
                          <span
                            className={`font-mono text-[11px] ${
                              layer.tier === 'top'
                                ? 'text-[#002A69]'
                                : layer.tier === 'mid'
                                  ? 'text-white/45'
                                  : 'text-white/35'
                            }`}
                          >
                            {layer.num}
                          </span>
                          <span
                            className={`text-[15px] tracking-[-0.015em] ${
                              layer.tier === 'top' ? 'font-medium' : 'font-light'
                            }`}
                          >
                            {layer.name}
                          </span>
                        </div>

                        <span
                          className={`font-mono text-[11.5px] ${
                            layer.tier === 'top'
                              ? 'text-[#566073]'
                              : layer.tier === 'mid'
                                ? 'text-white/50'
                                : 'text-white/35'
                          }`}
                        >
                          {layer.desc}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </FadeUp>

              {/* Pure, quiet isometric 3-plane print floating seamlessly into #060D1C */}
              <FadeUp delay={0.1} className="lg:col-span-6">
                <div className="mx-auto max-w-[540px]">
                  <img
                    src="/art/stack-print.webp"
                    alt={comparison.stackImageAlt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-auto block select-none [mask-image:radial-gradient(ellipse_78%_78%_at_50%_50%,black_58%,transparent_100%)]"
                  />
                </div>
              </FadeUp>
            </div>

            {/* Clean comparison toggle + readable 3-column layout */}
            <div className="mt-20 sm:mt-24 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                {(
                  [
                    ['crm', comparison.tabCrm],
                    ['salesforce', comparison.tabSalesforce],
                  ] as [CompTab, string][]
                ).map(([key, label]) => {
                  const active = compTab === key
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCompTab(key)}
                      className={`rounded-full px-4 py-1.5 text-[13px] transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#D2FF71] text-[#060D1C] font-medium'
                          : 'text-[#9EB0C9] hover:text-white bg-white/[0.05]'
                      }`}
                    >
                      {label}
                    </button>
                  )
                })}
              </div>

              <a
                href={withLangUrl('https://www.propin.ai/comparacion')}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-1 text-[13.5px] text-[#D2FF71] hover:underline"
              >
                {comparison.fullComparison}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            <div className="mt-7">
              <div className="hidden md:grid md:grid-cols-12 gap-8 px-5 pb-3 font-mono text-[10.5px] uppercase tracking-[0.12em]">
                <span className="md:col-span-3 text-white/35">{comparison.colDimension}</span>
                <span className="md:col-span-4 text-white/35">
                  {compTab === 'crm' ? comparison.colCrm : comparison.colSalesforce}
                </span>
                <span className="md:col-span-5 text-[#D2FF71]">{comparison.colPropin}</span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={compTab}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
                  className="space-y-2"
                >
                  {rows.map((row) => (
                    <div
                      key={row.id}
                      className="grid md:grid-cols-12 gap-2 md:gap-8 rounded-[14px] bg-white/[0.035] px-5 py-4 text-[14px]"
                    >
                      <span className="md:col-span-3 font-normal text-white">
                        {row.topic}
                      </span>
                      <span className="md:col-span-4 font-light text-[#8A99B0]">
                        {row.other}
                      </span>
                      <span className="md:col-span-5 font-light text-white">
                        {row.propin}
                      </span>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
