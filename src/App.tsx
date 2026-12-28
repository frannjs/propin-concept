import { useState } from 'react'
import { LanguageProvider } from './i18n/LanguageContext'
import { Navbar } from './components/Navbar'
import { HeroWorkbench } from './components/HeroWorkbench'
import { OfficialClientMarquee } from './components/BrandAssets'
import { ResultsSection } from './components/ResultsSection'
import { FourStepWorkflow } from './components/FourStepWorkflow'
import { FieldOsBento } from './components/FieldOsBento'
import { IndustriesAndIntegrations } from './components/IndustriesAndIntegrations'
import { Footer } from './components/Footer'
import { DemoModal } from './components/DemoModal'

export function App() {
  const [demoOpen, setDemoOpen] = useState(false)

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white text-[#0B1730] flex flex-col">
        <Navbar onOpenDemo={() => setDemoOpen(true)} />

        <main className="flex-1">
          <HeroWorkbench onOpenDemo={() => setDemoOpen(true)} />
          <div className="bg-white py-9 sm:py-11">
            <div className="mx-auto max-w-6xl px-5 sm:px-6">
              <OfficialClientMarquee variant="light" />
            </div>
          </div>
          <FourStepWorkflow onOpenDemo={() => setDemoOpen(true)} />
          <FieldOsBento onOpenDemo={() => setDemoOpen(true)} />
          <IndustriesAndIntegrations onOpenDemo={() => setDemoOpen(true)} />
          <ResultsSection onOpenDemo={() => setDemoOpen(true)} />
        </main>

        <Footer onOpenDemo={() => setDemoOpen(true)} />
        <DemoModal open={demoOpen} onClose={() => setDemoOpen(false)} />
      </div>
    </LanguageProvider>
  )
}

export default App
