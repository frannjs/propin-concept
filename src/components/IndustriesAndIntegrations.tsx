import React from 'react'
import { motion } from 'framer-motion'
import { EDITORIAL_EASE, FadeUp } from './MotionPrimitives'
import { useLanguage } from '../i18n/useLanguage'

interface IndustriesAndIntegrationsProps {
  onOpenDemo: () => void
}

const INTEGRATION_ITEMS_BY_GROUP: Record<
  string,
  Array<{ id: string; icon: string }>
> = {
  'crm-erp': [
    { id: 'salesforce', icon: '/assets/integrations/salesforce.svg' },
    { id: 'dynamics', icon: '/assets/integrations/dynamics.svg' },
    { id: 'sap', icon: '/assets/integrations/sap.svg' },
    { id: 'hubspot', icon: '/assets/integrations/hubspot.svg' },
  ],
  'data-reports': [
    { id: 'excel', icon: '/assets/integrations/excel.svg' },
    { id: 'powerbi', icon: '/assets/integrations/powerbi.svg' },
    { id: 'tableau', icon: '/assets/integrations/tableau.svg' },
    { id: 'vending', icon: '/assets/integrations/vending.svg' },
  ],
  'rep-tools': [
    { id: 'ios', icon: '/assets/integrations/apple.svg' },
    { id: 'android', icon: '/assets/integrations/android.svg' },
    { id: 'whatsapp', icon: '/assets/integrations/whatsapp.svg' },
    { id: 'teams', icon: '/assets/integrations/teams.svg' },
  ],
}

export const IndustriesAndIntegrations: React.FC<IndustriesAndIntegrationsProps> = ({
  onOpenDemo,
}) => {
  const { t } = useLanguage()
  const copy = t.integrations

  return (
    <section
      id="integrations"
      className="bg-white py-20 sm:py-24 scroll-mt-20"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-6">
        <FadeUp className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#868F9E]">
              {copy.eyebrow}
            </p>
            <h2 className="mt-3 text-[36px] sm:text-[48px] font-light leading-[1.06] tracking-[-0.04em] text-[#0B1730]">
              {copy.heading}
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            className="w-fit text-[14px] font-medium text-[#002A69] hover:underline cursor-pointer"
          >
            {copy.cta}
          </button>
        </FadeUp>

        <div className="grid md:grid-cols-3 gap-4 sm:gap-5">
          {copy.groups.map((group, groupIdx) => {
            const items = INTEGRATION_ITEMS_BY_GROUP[group.id] ?? []
            return (
              <FadeUp
                key={group.id}
                delay={groupIdx * 0.08}
                className="rounded-[20px] bg-[#F7F6F1] p-7 sm:p-8 flex flex-col justify-between ring-1 ring-[#0B1730]/[0.04]"
              >
                <div>
                  <h3 className="text-[18px] font-medium tracking-[-0.02em] text-[#0B1730]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-[14.5px] font-light leading-[1.6] text-[#566073]">
                    {group.description}
                  </p>
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {items.map((item) => (
                    <motion.span
                      key={item.id}
                      whileHover={{ y: -2 }}
                      transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-[12.5px] text-[#0B1730] shadow-[0_1px_2px_rgba(11,23,48,0.04)] ring-1 ring-[#0B1730]/[0.06]"
                    >
                      <img
                        src={item.icon}
                        alt=""
                        aria-hidden="true"
                        className="h-3.5 w-3.5 object-contain"
                      />
                      <span>{group.itemNames[item.id] ?? item.id}</span>
                    </motion.span>
                  ))}
                  <span className="inline-flex items-center rounded-full border border-dashed border-[#0B1730]/[0.18] bg-white/50 px-3 py-1.5 text-[12.5px] text-[#566073]">
                    {group.extra}
                  </span>
                </div>
              </FadeUp>
            )
          })}
        </div>

        <p className="mt-4 text-[11.5px] text-[#868F9E]">
          {copy.trademarkNotice}
        </p>
      </div>
    </section>
  )
}
