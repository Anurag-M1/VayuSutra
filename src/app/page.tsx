'use client'
import { usePortal } from '@/lib/store'
import { useT } from '@/lib/useT'
import { PortalHeader } from '@/components/portal/portal-header'
import { HeroSection } from '@/components/portal/sections/hero-section'
import { OverviewSection } from '@/components/portal/sections/overview-section'
import { InnovationSection } from '@/components/portal/sections/innovation-section'
import { IdeasGallerySection } from '@/components/portal/sections/ideas-gallery-section'
import { TopTenSection } from '@/components/portal/sections/top-ten-section'
import { SimulationSection } from '@/components/portal/sections/simulation-section'
import { CostBenefitSection } from '@/components/portal/sections/cost-benefit-section'
import { DeployMapSection } from '@/components/portal/sections/deploy-map-section'
import { MvpSection } from '@/components/portal/sections/mvp-section'
import { PatentSection } from '@/components/portal/sections/patent-section'
import { ProposalSection } from '@/components/portal/sections/proposal-section'
import { CabinetMode } from '@/components/portal/sections/cabinet-mode'
import { Wind, Leaf } from 'lucide-react'

export default function Home() {
  const { lang, activeSection, cabinetMode } = usePortal()
  const { t } = useT()

  if (cabinetMode) {
    return <CabinetMode />
  }

  return (
    <div className="min-h-screen flex flex-col bg-background" lang={lang}>
      <PortalHeader />

      <main className="flex-1">
        {activeSection === 'overview' && (
          <>
            <HeroSection />
            <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
              <OverviewSection />
            </div>
          </>
        )}

        {activeSection !== 'overview' && (
          <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-8 sm:py-10">
            {activeSection === 'innovation' && <InnovationSection />}
            {activeSection === 'ideas' && <IdeasGallerySection />}
            {activeSection === 'topTen' && <TopTenSection />}
            {activeSection === 'simulation' && <SimulationSection />}
            {activeSection === 'costBenefit' && <CostBenefitSection />}
            {activeSection === 'deployMap' && <DeployMapSection />}
            {activeSection === 'mvp' && <MvpSection />}
            {activeSection === 'patent' && <PatentSection />}
            {activeSection === 'proposal' && <ProposalSection />}
          </div>
        )}
      </main>

      <PortalFooter />
    </div>
  )
}

function PortalFooter() {
  const { t } = useT()
  return (
    <footer className="border-t border-border bg-card mt-auto">
      <div className="tricolor-bar h-0.5 w-full opacity-50" />
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-6 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
              <Wind className="w-4 h-4" />
            </div>
            <div>
              <div className="text-sm font-semibold text-foreground">{t('portalTitle')}</div>
              <div className="text-xs text-muted-foreground">{t('footerText')}</div>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Leaf className="w-3.5 h-3.5 text-[var(--gov-green)]" />
            {t('footerNote')}
          </div>
        </div>
      </div>
    </footer>
  )
}
