import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PropinLogo } from './BrandAssets'
import { EDITORIAL_EASE } from './MotionPrimitives'
import { useLanguage, type LangCode } from '../i18n/useLanguage'

export type { LangCode }

interface NavbarProps {
  onOpenDemo: () => void
}

const LANG_CODES: readonly LangCode[] = ['ES', 'EN', 'PT']

export const Navbar: React.FC<NavbarProps> = ({ onOpenDemo }) => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { lang, setLang, t } = useLanguage()
  const copy = t.nav

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#how', label: copy.how, external: false },
    { href: '#product', label: copy.product, external: false },
    { href: '#comparison', label: copy.comparison, external: false },
    { href: '#integrations', label: copy.integrations, external: false },
    { href: '#results', label: copy.results, external: false },
    { href: 'https://www.propin.ai/articles', label: copy.articles, external: true },
  ]

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: EDITORIAL_EASE }}
      className="fixed inset-x-0 top-0 z-50 px-4 sm:px-6 pt-3.5"
    >
      <nav
        aria-label={copy.ariaPrimary}
        className={`mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full px-4 sm:px-5 transition-all duration-300 ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md border border-[#0B1730]/[0.10] shadow-[0_8px_28px_-6px_rgba(11,23,48,0.12)]'
            : 'bg-white/88 backdrop-blur-md border border-[#0B1730]/[0.07] shadow-[0_4px_18px_rgba(11,23,48,0.05)]'
        }`}
      >
        <a href="#" className="pl-1 shrink-0" aria-label="Propin">
          <PropinLogo className="h-[18px] w-auto" color="#002A69" />
        </a>

        <ul className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                className="whitespace-nowrap text-[13.5px] font-normal text-[#545E70] transition-colors hover:text-[#0B1730]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={copy.ariaLanguage}
            className="flex items-center rounded-full border border-[#0B1730]/[0.08] bg-[#F7F6F1] p-0.5"
          >
            {LANG_CODES.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className={`relative rounded-full px-2 py-0.5 font-mono text-[10.5px] transition-colors cursor-pointer ${
                  lang === code
                    ? 'text-[#0B1730] font-medium'
                    : 'text-[#848D9D] hover:text-[#0B1730]'
                }`}
              >
                {lang === code && (
                  <motion.span
                    layoutId="nav-lang-pill"
                    transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                    className="absolute inset-0 rounded-full bg-white shadow-xs"
                  />
                )}
                <span className="relative z-10">{code}</span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenDemo}
            className="whitespace-nowrap rounded-full bg-[#0B1730] px-4 py-2 text-[13px] font-medium text-white transition-all hover:bg-[#002A69] active:scale-[0.98] cursor-pointer"
          >
            {copy.book}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#0B1730]/10 bg-white text-[#0B1730]"
          aria-label={copy.ariaToggleMenu}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="md:hidden mx-auto mt-2 max-w-6xl rounded-2xl border border-[#0B1730]/10 bg-white p-4 shadow-xl"
          >
            <div className="flex flex-col gap-1">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noreferrer' : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2 text-[14.5px] text-[#0B1730] hover:bg-[#F7F6F1]"
                >
                  {item.label}
                </a>
              ))}
              <div className="my-2 h-px bg-[#0B1730]/[0.08]" />
              <div className="flex items-center justify-between px-1">
                <div
                  role="group"
                  aria-label={copy.ariaLanguage}
                  className="flex items-center gap-1 rounded-full bg-[#F7F6F1] p-0.5"
                >
                  {LANG_CODES.map((code) => (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={lang === code}
                      onClick={() => setLang(code)}
                      className={`rounded-full px-2.5 py-1 font-mono text-[11px] cursor-pointer ${
                        lang === code ? 'bg-white text-[#0B1730] font-medium' : 'text-[#848D9D]'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenDemo()
                  }}
                  className="whitespace-nowrap rounded-full bg-[#0B1730] px-4 py-2 text-[13px] font-medium text-white cursor-pointer"
                >
                  {copy.book}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
