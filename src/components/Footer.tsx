import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PropinLogo } from './BrandAssets'
import { EDITORIAL_EASE, FadeUp, HairlineDraw } from './MotionPrimitives'
import { useLanguage } from '../i18n/useLanguage'

interface FooterProps {
  onOpenDemo: () => void
}

export const Footer: React.FC<FooterProps> = ({ onOpenDemo }) => {
  const { t, withLangUrl } = useLanguage()
  const copy = t.footer
  const footerRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ['start end', 'end end'],
  })
  const skylineY = useTransform(scrollYProgress, [0, 1], [32, 0])
  const skylineScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.0])

  return (
    <footer ref={footerRef} className="bg-white px-2 sm:px-3 pt-2 sm:pt-3">
      <div className="grain-dark relative overflow-hidden rounded-t-[24px] sm:rounded-t-[32px] bg-[#060D1C] text-white">
        {/* Full-bleed painterly twilight cityscape horizon with subtle scroll lift */}
        <motion.img
          src="/art/footer-skyline.webp"
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          style={{ y: skylineY, scale: skylineScale }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-bottom opacity-85 will-change-transform"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[#060D1C]/58"
        />

        <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6 pt-28 sm:pt-36 pb-10">
          {/* Iconic, spacious closing statement */}
          <FadeUp className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-20">
            <div className="max-w-2xl">
              <h2 className="text-[36px] sm:text-[54px] font-light leading-[1.05] tracking-[-0.04em] text-white text-balance">
                {copy.headingPrefix}
                <span className="text-[#D2FF71]">{copy.headingHighlight}</span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onOpenDemo}
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-[14.5px] font-medium text-[#0B1730] hover:bg-[#D2FF71] transition-colors cursor-pointer"
              >
                {copy.bookDemo}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </button>
              <a
                href={withLangUrl('https://www.propin.ai/sample-report')}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-12 items-center rounded-full border border-white/25 bg-[#060D1C]/45 px-6 text-[14.5px] text-white backdrop-blur-xs hover:border-white/60 transition-colors"
              >
                {copy.territoryReport}
              </a>
            </div>
          </FadeUp>

          <HairlineDraw className="h-px w-full bg-white/15" />

          {/* Clean concise 4-column directory */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 text-[13.5px]">
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B8C6DA] mb-3.5">
                {copy.colPlatform}
              </p>
              <ul className="space-y-2.5 text-white/90">
                <li><a href="#how" className="hover:text-[#D2FF71] transition-colors">{t.nav.how}</a></li>
                <li><a href="#product" className="hover:text-[#D2FF71] transition-colors">{t.nav.product}</a></li>
                <li><a href="#comparison" className="hover:text-[#D2FF71] transition-colors">{t.nav.comparison}</a></li>
                <li><a href="#integrations" className="hover:text-[#D2FF71] transition-colors">{t.nav.integrations}</a></li>
                <li><a href="#results" className="hover:text-[#D2FF71] transition-colors">{t.nav.results}</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B8C6DA] mb-3.5">
                {copy.colUseCases}
              </p>
              <ul className="space-y-2.5 text-white/90">
                <li><a href={withLangUrl('https://www.propin.ai/')} target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.useCases.b2b}</a></li>
                <li><a href={withLangUrl('https://www.propin.ai/')} target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.useCases.vending}</a></li>
                <li><a href={withLangUrl('https://www.propin.ai/')} target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.useCases.horeca}</a></li>
                <li><a href={withLangUrl('https://www.propin.ai/')} target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.useCases.merchant}</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B8C6DA] mb-3.5">
                {copy.colResources}
              </p>
              <ul className="space-y-2.5 text-white/90">
                <li><a href="https://www.propin.ai/articles" target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.resources.articles}</a></li>
                <li><a href={withLangUrl('https://www.propin.ai/comparacion')} target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.resources.comparison}</a></li>
                <li><a href={withLangUrl('https://www.propin.ai/rutas')} target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.resources.routePlanner}</a></li>
                <li><a href="https://www.linkedin.com/company/propin-ai/" target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">{copy.resources.linkedin}</a></li>
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#B8C6DA] mb-3.5">
                {copy.colCampo}
              </p>
              <p className="text-[13px] font-light leading-relaxed text-white/80 mb-3">
                {copy.campoDesc}
              </p>
              <div className="flex items-center gap-3 text-[13px] text-white">
                <a
                  href="https://apps.apple.com/app/id6838722035"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D2FF71] transition-colors"
                >
                  App Store ↗
                </a>
                <span className="text-white/30">·</span>
                <a
                  href="https://play.google.com/store/apps/details?id=ai.propin.campo"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#D2FF71] transition-colors"
                >
                  Google Play ↗
                </a>
              </div>
            </div>
          </div>

          {/* Crisp Legal Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-t border-white/20 pt-7 text-[12.5px] text-white/85">
            <span>{copy.copyright}</span>
            <div className="flex flex-wrap items-center gap-5">
              <a href="https://www.propin.ai/privacy" target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">
                {copy.privacy}
              </a>
              <a href="https://www.propin.ai/more/terms-and-conditions" target="_blank" rel="noreferrer" className="hover:text-[#D2FF71] transition-colors">
                {copy.terms}
              </a>
            </div>
          </div>
        </div>

        {/* Monumental full-width brand wordmark rising quietly out of the twilight skyline */}
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 0.2, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.9, ease: EDITORIAL_EASE }}
          className="relative z-10 pointer-events-none select-none mx-auto max-w-6xl px-5 sm:px-6 pt-6 pb-8"
        >
          <PropinLogo className="w-full h-auto max-h-[155px]" color="#FFFFFF" />
        </motion.div>
      </div>
    </footer>
  )
}
