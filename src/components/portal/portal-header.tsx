'use client'
import { usePortal } from '@/lib/store'
import { useT } from '@/lib/useT'
import { Button } from '@/components/ui/button'
import { Languages, Maximize2, Minimize2, Wind, Leaf } from 'lucide-react'
import type { SectionId } from '@/lib/store'

const NAV_ITEMS: { id: SectionId; key: any }[] = [
  { id: 'overview', key: 'navOverview' },
  { id: 'innovation', key: 'navInnovation' },
  { id: 'ideas', key: 'navIdeas' },
  { id: 'topTen', key: 'navTopTen' },
  { id: 'simulation', key: 'navSimulation' },
  { id: 'costBenefit', key: 'navCostBenefit' },
  { id: 'deployMap', key: 'navDeployMap' },
  { id: 'mvp', key: 'navMvp' },
  { id: 'patent', key: 'navPatent' },
  { id: 'proposal', key: 'navProposal' },
]

export function PortalHeader() {
  const { lang, t } = useT()
  const { activeSection, setSection, toggleLang, cabinetMode, setCabinetMode } = usePortal()

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur border-b border-border no-print">
      <div className="tricolor-bar h-1 w-full" />

      <div className="bg-card">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="relative flex-shrink-0">
              <div className="w-11 h-11 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-sm">
                <Wind className="w-5 h-5" />
              </div>
              <Leaf className="w-3.5 h-3.5 absolute -bottom-0.5 -right-0.5 text-[var(--gov-green)] bg-card rounded-full p-0.5" />
            </div>
            <div className="min-w-0">
              <div className="text-[10px] sm:text-xs uppercase tracking-wider text-muted-foreground font-medium truncate">
                {t('govBadge')}
              </div>
              <h1 className="text-sm sm:text-base lg:text-lg font-bold text-primary leading-tight truncate">
                {t('portalTitle')}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={toggleLang}
              className="h-9 gap-1.5 text-xs sm:text-sm"
            >
              <Languages className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{lang === 'en' ? 'हिंदी' : 'English'}</span>
            </Button>
            <Button
              variant={cabinetMode ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCabinetMode(!cabinetMode)}
              className="h-9 gap-1.5 text-xs sm:text-sm"
            >
              {cabinetMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{cabinetMode ? t('exitCabinet') : t('cabinetMode')}</span>
            </Button>
          </div>
        </div>
      </div>

      <nav className="border-t border-border bg-secondary/50 overflow-x-auto">
        <div className="max-w-[1400px] mx-auto px-2 sm:px-4 flex items-center gap-0.5 overflow-x-auto">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`relative px-3 sm:px-4 py-2.5 text-xs sm:text-sm font-medium whitespace-nowrap transition-colors ${
                activeSection === item.id
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {t(item.key)}
              {activeSection === item.id && (
                <span className="absolute bottom-0 left-2 right-2 h-0.5 bg-primary rounded-t-full" />
              )}
            </button>
          ))}
        </div>
      </nav>
    </header>
  )
}
