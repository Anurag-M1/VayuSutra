'use client'
import { useState, useMemo } from 'react'
import { useT } from '@/lib/useT'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ideas, type IdeaCategory } from '@/lib/data'
import { Search, Lightbulb, IndianRupee, TrendingUp, FlaskConical, ScrollText } from 'lucide-react'

const CATEGORY_LABELS: Record<IdeaCategory, { en: string; hi: string }> = {
  road: { en: 'Road Dust', hi: 'सड़क धूल' },
  vehicular: { en: 'Vehicular', hi: 'वाहन' },
  construction: { en: 'Construction', hi: 'निर्माण' },
  industrial: { en: 'Industrial', hi: 'औद्योगिक' },
  biomass: { en: 'Biomass', hi: 'बायोमास' },
  hotspot: { en: 'Hotspot', hi: 'हॉटस्पॉट' },
}

const CATEGORY_COLORS: Record<IdeaCategory, string> = {
  road: 'bg-blue-50 text-blue-700 border-blue-200',
  vehicular: 'bg-purple-50 text-purple-700 border-purple-200',
  construction: 'bg-amber-50 text-amber-700 border-amber-200',
  industrial: 'bg-slate-50 text-slate-700 border-slate-200',
  biomass: 'bg-orange-50 text-orange-700 border-orange-200',
  hotspot: 'bg-red-50 text-red-700 border-red-200',
}

export function IdeasGallerySection() {
  const { t, lang } = useT()
  const [filter, setFilter] = useState<IdeaCategory | 'all'>('all')
  const [search, setSearch] = useState('')

  const filtered = useMemo(() => {
    return ideas.filter((idea) => {
      if (filter !== 'all' && idea.category !== filter) return false
      if (search && !idea.name.toLowerCase().includes(search.toLowerCase()) && !idea.problem.toLowerCase().includes(search.toLowerCase())) return false
      return true
    })
  }, [filter, search])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('ideasTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('ideasSub')}</p>
      </div>

      {/* Filter bar */}
      <Card className="p-4 space-y-4">
        <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
          <div className="flex-1 relative">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t('ideasSearch')}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <FilterChip active={filter === 'all'} onClick={() => setFilter('all')}>
              {t('ideasFilterAll')}
            </FilterChip>
            {(Object.keys(CATEGORY_LABELS) as IdeaCategory[]).map((cat) => (
              <FilterChip key={cat} active={filter === cat} onClick={() => setFilter(cat)}>
                {CATEGORY_LABELS[cat][lang]}
              </FilterChip>
            ))}
          </div>
        </div>
        <div className="text-xs text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{filtered.length}</span> of {ideas.length} ideas
        </div>
      </Card>

      {/* Ideas grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((idea) => (
          <IdeaCard key={idea.id} idea={idea} lang={lang} />
        ))}
      </div>
    </div>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
        active
          ? 'bg-primary text-primary-foreground border-primary'
          : 'bg-card text-muted-foreground border-border hover:border-primary/30 hover:text-foreground'
      }`}
    >
      {children}
    </button>
  )
}

function IdeaCard({ idea, lang }: { idea: typeof ideas[0]; lang: 'en' | 'hi' }) {
  const { t } = useT()
  const [expanded, setExpanded] = useState(false)
  const catLabel = CATEGORY_LABELS[idea.category][lang]

  return (
    <Card className="p-4 space-y-3 hover:shadow-md transition-shadow flex flex-col">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="text-xs font-mono text-muted-foreground">#{String(idea.id).padStart(3, '0')}</span>
          <Badge variant="outline" className={`text-[10px] ${CATEGORY_COLORS[idea.category]}`}>{catLabel}</Badge>
        </div>
        <div className="flex items-center gap-1 text-xs font-semibold text-[var(--gov-green)]">
          <TrendingUp className="w-3 h-3" />
          -{idea.pollutionReduction}%
        </div>
      </div>

      <h3 className="font-semibold text-sm leading-tight">{idea.name}</h3>

      <p className="text-xs text-muted-foreground leading-relaxed">{idea.problem}</p>

      {expanded && (
        <div className="space-y-2 text-xs pt-2 border-t border-border">
          <div>
            <div className="font-semibold text-foreground mb-0.5 flex items-center gap-1"><FlaskConical className="w-3 h-3" /> Mechanism</div>
            <p className="text-muted-foreground leading-relaxed">{idea.mechanism}</p>
          </div>
          <div>
            <div className="font-semibold text-foreground mb-0.5">Materials</div>
            <p className="text-muted-foreground leading-relaxed">{idea.materials}</p>
          </div>
          <div>
            <div className="font-semibold text-foreground mb-0.5">Scientific Principle</div>
            <p className="text-muted-foreground leading-relaxed">{idea.scientificPrinciple}</p>
          </div>
        </div>
      )}

      {/* Score bars */}
      <div className="space-y-1.5 text-xs">
        <ScoreBar label={t('innovationScore')} score={idea.innovationScore} color="bg-[var(--gov-saffron)]" />
        <ScoreBar label={t('patentabilityScore')} score={idea.patentScore} color="bg-primary" />
        <ScoreBar label={t('impactScore')} score={idea.impact} color="bg-[var(--gov-green)]" />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-border mt-auto">
        <div className="flex items-center gap-1 text-xs font-mono">
          <IndianRupee className="w-3 h-3" />
          {idea.cost.toLocaleString('en-IN')}
        </div>
        <Button variant="ghost" size="sm" className="h-7 text-xs px-2" onClick={() => setExpanded(!expanded)}>
          {expanded ? '−' : '+'} {t('viewDetails')}
        </Button>
      </div>
    </Card>
  )
}

function ScoreBar({ label, score, color }: { label: string; score: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-16 text-muted-foreground text-[10px] uppercase">{label}</span>
      <div className="flex-1 h-1.5 bg-secondary rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${score * 10}%` }} />
      </div>
      <span className="w-6 text-right font-mono text-[10px] text-muted-foreground">{score.toFixed(1)}</span>
    </div>
  )
}

// (ScoreBar helper removed local t() fallback — uses parent's t() via useT hook)
