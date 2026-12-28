import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, CheckCircle2, X } from 'lucide-react'
import { PropinLogo } from './BrandAssets'
import { EDITORIAL_EASE } from './MotionPrimitives'
import { useLanguage } from '../i18n/useLanguage'

interface DemoModalProps {
  open: boolean
  onClose: () => void
}

export const DemoModal: React.FC<DemoModalProps> = ({ open, onClose }) => {
  const { t } = useLanguage()
  const copy = t.demoModal
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setDone(true)
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1730]/45 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
            className="relative w-full max-w-md rounded-[20px] border border-[#0B1730]/10 bg-white p-7 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeAria}
              className="absolute right-5 top-5 inline-flex h-8 w-8 items-center justify-center rounded-full text-[#868F9E] hover:bg-[#F7F6F1] hover:text-[#0B1730] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <PropinLogo className="h-4 w-auto mb-5" color="#002A69" />

            {done ? (
              <div className="py-3">
                <CheckCircle2 className="h-6 w-6 text-[#002A69] mb-3" />
                <h3
                  id="demo-modal-title"
                  className="text-[24px] font-light tracking-[-0.025em] text-[#0B1730]"
                >
                  {copy.successTitle}
                </h3>
                <p className="mt-2 text-[14px] font-light text-[#566073]">
                  {copy.successPrefix}
                  {name}
                  {copy.successMid}
                  <span className="font-normal text-[#0B1730]">{email}</span>
                  {copy.successCompanyBridge}
                  {company}
                  {copy.successEnd}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setDone(false)
                    onClose()
                  }}
                  className="mt-6 h-10 w-full rounded-full bg-[#0B1730] text-[13.5px] font-medium text-white hover:bg-[#002A69] cursor-pointer"
                >
                  {copy.done}
                </button>
              </div>
            ) : (
              <>
                <h3
                  id="demo-modal-title"
                  className="text-[24px] font-light tracking-[-0.025em] text-[#0B1730]"
                >
                  {copy.title}
                </h3>
                <p className="mt-1.5 text-[14px] font-light text-[#566073]">
                  {copy.subtitle}
                </p>

                <form onSubmit={handleSubmit} className="mt-5 space-y-3">
                  <input
                    id="demo-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.namePlaceholder}
                    className="h-11 w-full rounded-xl border border-[#0B1730]/12 bg-[#FCFCF9] px-3.5 text-[14px] text-[#0B1730] placeholder:text-[#868F9E] focus:border-[#002A69] focus:bg-white focus:outline-none"
                  />
                  <input
                    id="demo-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    className="h-11 w-full rounded-xl border border-[#0B1730]/12 bg-[#FCFCF9] px-3.5 text-[14px] text-[#0B1730] placeholder:text-[#868F9E] focus:border-[#002A69] focus:bg-white focus:outline-none"
                  />
                  <input
                    id="demo-company"
                    name="company"
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={copy.companyPlaceholder}
                    className="h-11 w-full rounded-xl border border-[#0B1730]/12 bg-[#FCFCF9] px-3.5 text-[14px] text-[#0B1730] placeholder:text-[#868F9E] focus:border-[#002A69] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="mt-2 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#0B1730] text-[14px] font-medium text-white hover:bg-[#002A69] transition-colors cursor-pointer"
                  >
                    {copy.submit}
                    <ArrowRight className="h-3.5 w-3.5 text-[#D2FF71]" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
