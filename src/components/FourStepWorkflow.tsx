import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { EDITORIAL_EASE, FadeUp } from './MotionPrimitives'
import { useLanguage } from '../i18n/useLanguage'

interface FourStepWorkflowProps {
  onOpenDemo: () => void
}

const STEP_BEACONS: Record<string, { left: string; top: string }> = {
  identify: { left: '19%', top: '21%' },
  prioritize: { left: '69%', top: '26%' },
  execute: { left: '23%', top: '74%' },
  learn: { left: '78%', top: '76%' },
}

export const FourStepWorkflow: React.FC<FourStepWorkflowProps> = ({ onOpenDemo }) => {
  const [active, setActive] = useState(0)
  const { t } = useLanguage()
  const copy = t.workflow
  const steps = copy.steps
  const current = steps[active]
  const currentBeacon = STEP_BEACONS[current.id] ?? { left: '19%', top: '21%' }

  return (
    <section id="how" className="bg-white px-2 sm:px-3 scroll-mt-20">
      <div className="grain-light relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#F7F6F1] py-22 sm:py-28">
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
          <FadeUp className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#868F9E]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-[36px] sm:text-[50px] font-light leading-[1.06] tracking-[-0.04em] text-[#0B1730]">
              {copy.heading}
            </h2>
          </FadeUp>

          {/* Clean 2-column editorial split: animated Swiss risograph print left + animated hairline rows right */}
          <div className="mt-14 grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left: Swiss risograph cartography print with gliding live focus beacon */}
            <FadeUp delay={0.08} className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-[22px] bg-[#F5F5F0] shadow-[0_1px_2px_rgba(11,23,48,0.03),0_12px_28px_-14px_rgba(11,23,48,0.08)] ring-1 ring-[#0B1730]/[0.05]">
                <motion.img
                  src="/art/cartography-print.webp"
                  alt={copy.imageAlt}
                  loading="lazy"
                  decoding="async"
                  animate={{ scale: active % 2 === 0 ? 1.0 : 1.025 }}
                  transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
                  className="w-full h-auto block will-change-transform"
                />

                {/* Gliding subtle live beacon moving across the 4 chartreuse priority blocks */}
                <motion.div
                  aria-hidden="true"
                  animate={{ left: currentBeacon.left, top: currentBeacon.top }}
                  transition={{ type: 'spring', stiffness: 170, damping: 24 }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2"
                >
                  <span className="relative flex h-3.5 w-3.5 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0B1730] opacity-40" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full bg-[#0B1730] ring-2 ring-[#D2FF71]" />
                  </span>
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={`${current.id}-${current.tag}`}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 6 }}
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="whitespace-nowrap rounded-full bg-[#0B1730]/92 px-2.5 py-1 font-mono text-[10.5px] text-white shadow-md backdrop-blur-xs"
                    >
                      {current.tag}
                    </motion.span>
                  </AnimatePresence>
                </motion.div>
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 rounded-[14px] bg-white/80 px-4 py-3 text-[13px] ring-1 ring-[#0B1730]/[0.04]">
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#002A69] shrink-0">
                  {current.num} · {current.eyebrow}
                </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${current.id}-${current.stat}`}
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="text-[#566073] text-right"
                  >
                    {current.stat}
                  </motion.span>
                </AnimatePresence>
              </div>
            </FadeUp>

            {/* Right: Sculpted rounded step cards — zero hairline lines */}
            <FadeUp delay={0.14} className="lg:col-span-6">
              <div className="space-y-3">
                {steps.map((step, idx) => {
                  const isActive = idx === active
                  return (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActive(idx)}
                      className={`w-full text-left rounded-[20px] px-6 py-5 transition-all duration-300 cursor-pointer group ${
                        isActive
                          ? 'bg-white shadow-[0_1px_2px_rgba(11,23,48,0.03),0_12px_28px_-14px_rgba(11,23,48,0.08)] ring-1 ring-[#0B1730]/[0.05]'
                          : 'bg-white/55 hover:bg-white/85 ring-1 ring-[#0B1730]/[0.04]'
                      }`}
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`font-mono text-[12px] transition-colors ${
                            isActive ? 'text-[#002A69] font-medium' : 'text-[#868F9E]'
                          }`}
                        >
                          {step.num}
                        </span>
                        <div className="flex-1">
                          <span className="block font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#868F9E]">
                            {step.eyebrow}
                          </span>
                          <h3
                            className={`mt-1 text-[19px] sm:text-[21px] font-light tracking-[-0.025em] transition-colors ${
                              isActive ? 'text-[#0B1730]' : 'text-[#566073] group-hover:text-[#0B1730]'
                            }`}
                          >
                            {step.question}
                          </h3>
                          <AnimatePresence initial={false}>
                            {isActive && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                                className="overflow-hidden"
                              >
                                <p className="pt-2.5 text-[14.5px] font-light leading-[1.65] text-[#566073]">
                                  {step.description}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="mt-7 pl-1">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="group inline-flex items-center gap-2 text-[14.5px] font-medium text-[#0B1730] hover:text-[#002A69] transition-colors cursor-pointer"
                >
                  {copy.cta}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            </FadeUp>
          </div>

          {/* Uncluttered Editorial Bridge Statement */}
          <FadeUp delay={0.1} className="mt-24 sm:mt-32 mx-auto max-w-4xl text-center">
            <p className="text-[28px] sm:text-[42px] font-light leading-[1.22] tracking-[-0.035em] text-[#868F9E] text-balance">
              {copy.bridge.start}
              <span className="text-[#0B1730]">{copy.bridge.highlight1}</span>
              {copy.bridge.mid1}
              <span className="text-[#0B1730]">{copy.bridge.highlight2}</span>
              {copy.bridge.mid2}
              <span className="text-[#0B1730]">{copy.bridge.highlight3}</span>
              {copy.bridge.end}
            </p>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
