import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { AnimatedMetric, EDITORIAL_EASE, FadeUp } from './MotionPrimitives'
import { useLanguage } from '../i18n/useLanguage'

interface ResultsSectionProps {
  onOpenDemo: () => void
}

export const ResultsSection: React.FC<ResultsSectionProps> = ({ onOpenDemo }) => {
  const { t } = useLanguage()
  const copy = t.results

  return (
    <section id="results" className="bg-white px-2 sm:px-3 scroll-mt-20">
      <div className="grain-light relative overflow-hidden rounded-[24px] sm:rounded-[32px] bg-[#F7F6F1] py-22 sm:py-28">
        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
          {/* Clean editorial header */}
          <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#002A69]">
                {copy.eyebrow}
              </p>
              <h2 className="mt-3 text-[36px] sm:text-[50px] font-light leading-[1.06] tracking-[-0.04em] text-[#0B1730]">
                {copy.headingPrefix}
                <span className="inline-block rounded-[9px] bg-[#D2FF71] px-2.5 py-0.5 font-normal text-[#0B1730]">
                  {copy.headingHighlight}
                </span>
                {copy.headingSuffix}
              </h2>
            </div>

            <div className="md:text-right shrink-0">
              <p className="text-[36px] sm:text-[44px] font-light leading-none tracking-[-0.045em] tabular-nums text-[#002A69]">
                <AnimatedMetric target={500} suffix="K+" />
              </p>
              <p className="mt-2 text-[13.5px] font-normal text-[#0B1730]">
                {copy.evaluatedLabel}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-[#566073]">
                {copy.regions}
              </p>
            </div>
          </FadeUp>

          {/* Sleek floating 4-card row — zero divider lines, pure typographic impact */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {copy.stats.map((stat, idx) => (
              <FadeUp key={stat.id} delay={idx * 0.06}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                  className="group relative h-full rounded-[20px] bg-white p-7 sm:p-8 flex flex-col justify-between shadow-[0_1px_2px_rgba(11,23,48,0.03),0_12px_28px_-14px_rgba(11,23,48,0.08)] ring-1 ring-[#0B1730]/[0.05] hover:shadow-[0_18px_36px_-14px_rgba(11,23,48,0.13)] transition-shadow duration-300"
                >
                  <p className="text-[58px] sm:text-[66px] font-light leading-none tracking-[-0.055em] tabular-nums text-[#0B1730]">
                    <AnimatedMetric
                      prefix={stat.prefix}
                      target={stat.target}
                      suffix={stat.suffix}
                    />
                  </p>

                  <div className="mt-8">
                    <h3 className="text-[16px] font-medium tracking-[-0.015em] text-[#0B1730]">
                      {stat.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] font-light leading-[1.5] text-[#566073] text-pretty">
                      {stat.detail}
                    </p>
                  </div>
                </motion.div>
              </FadeUp>
            ))}
          </div>

          {/* Clean footer bar with crisp primary pill CTA */}
          <FadeUp
            delay={0.14}
            className="mt-9 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <p className="text-[12px] text-[#868F9E]">
              {copy.footnote}
            </p>
            <button
              type="button"
              onClick={onOpenDemo}
              className="group inline-flex h-11 w-fit items-center gap-2 rounded-full bg-[#0B1730] px-5 text-[13.5px] font-medium text-white transition-all hover:bg-[#002A69] active:scale-[0.98] cursor-pointer shrink-0"
            >
              {copy.cta}
              <ArrowRight className="h-3.5 w-3.5 text-[#D2FF71] transition-transform group-hover:translate-x-0.5" />
            </button>
          </FadeUp>
        </div>
      </div>
    </section>
  )
}
