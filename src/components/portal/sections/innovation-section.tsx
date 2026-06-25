'use client'
import { useT } from '@/lib/useT'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { heroFeatures } from '@/lib/data'
import {
  Award,
  Cog,
  Leaf,
  Sparkles,
  Zap,
  Shield,
  IndianRupee,
  TrendingUp,
  Wind,
  Filter,
  Box,
} from 'lucide-react'

export function InnovationSection() {
  const { t } = useT()

  const stages = [
    { num: '01', name: t('stage1Name'), desc: t('stage1Desc'), icon: <Wind className="w-5 h-5" />, color: 'text-[var(--gov-cyan)]', bg: 'bg-cyan-50' },
    { num: '02', name: t('stage2Name'), desc: t('stage2Desc'), icon: <Zap className="w-5 h-5" />, color: 'text-[var(--gov-saffron)]', bg: 'bg-amber-50' },
    { num: '03', name: t('stage3Name'), desc: t('stage3Desc'), icon: <Leaf className="w-5 h-5" />, color: 'text-[var(--gov-green)]', bg: 'bg-emerald-50' },
    { num: '04', name: t('stage4Name'), desc: t('stage4Desc'), icon: <Filter className="w-5 h-5" />, color: 'text-primary', bg: 'bg-indigo-50' },
  ]

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Badge className="bg-[var(--gov-saffron)] text-white hover:bg-[var(--gov-saffron)]">Winner · Innovation Challenge</Badge>
          <Badge variant="outline" className="border-primary/30 text-primary">Mixed Hotspot Target</Badge>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-foreground">{t('innovationTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('innovationSub')}</p>
        <p className="text-lg font-medium text-primary italic">{t('innovationTagline')}</p>
      </div>

      {/* Hero diagram */}
      <Card className="p-6 sm:p-8 bg-gradient-to-br from-card via-card to-secondary/40">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Tower diagram */}
          <div className="flex justify-center">
            <TowerDiagram />
          </div>
          {/* Problem + mechanism */}
          <div className="space-y-5">
            <div>
              <h3 className="text-sm uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-2">
                <Award className="w-4 h-4" /> {t('problemSolvedTitle')}
              </h3>
              <p className="text-sm leading-relaxed">
                Mixed hotspots — traffic junctions, market zones, and major intersections — experience 2-3× ambient PM concentrations due to compounding of resuspended road dust (PM10) and idling-vehicle exhaust (PM2.5). No existing single-technology solution addresses both. VayuSutra solves this with a 4-stage hybrid tuned for the Delhi pollution cocktail.
              </p>
            </div>
            <div>
              <h3 className="text-sm uppercase tracking-wider text-muted-foreground font-semibold mb-2 flex items-center gap-2">
                <Cog className="w-4 h-4" /> {t('mechanismTitle')}
              </h3>
              <p className="text-sm leading-relaxed">
                Air enters through a wind-aligned intake shroud at 1.5m height — directly in the pollution plume of idling vehicles. A 4-stage sequence progressively removes coarse PM, fine PM, gases (NOx/SOx), and VOCs/odors. Each stage is independently serviceable and replaceable in under 30 minutes.
              </p>
            </div>
          </div>
        </div>
      </Card>

      {/* 4-stage breakdown */}
      <div className="space-y-3">
        <h3 className="text-xl font-semibold">4-Stage Hybrid Filtration Architecture</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stages.map((stage) => (
            <Card key={stage.num} className="p-5 space-y-3 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <span className={`w-10 h-10 rounded-lg ${stage.bg} ${stage.color} flex items-center justify-center`}>
                  {stage.icon}
                </span>
                <span className="text-3xl font-bold text-muted-foreground/30">{stage.num}</span>
              </div>
              <div>
                <h4 className="font-semibold text-sm">{stage.name}</h4>
                <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{stage.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Hero Features (Top 5) */}
      <Card className="p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-[var(--gov-saffron)]" />
          <h3 className="text-xl font-semibold">Top 5 Hero Features · Phase 5</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Each feature selected for cabinet wow-factor, scientific defensibility, and operational advantage. Ranked by composite impact across political, environmental, and economic dimensions.
        </p>
        <div className="space-y-4">
          {heroFeatures.map((feat) => (
            <div key={feat.rank} className="flex gap-4 p-4 rounded-lg border border-border bg-card hover:bg-secondary/30 transition-colors">
              <div className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                feat.rank === 1 ? 'bg-[var(--gov-saffron)]' :
                feat.rank === 2 ? 'bg-[var(--gov-green)]' :
                feat.rank === 3 ? 'bg-primary' :
                feat.rank === 4 ? 'bg-[var(--gov-cyan)]' : 'bg-muted-foreground'
              }`}>
                {feat.rank}
              </div>
              <div className="flex-1 space-y-1.5">
                <h4 className="font-semibold text-sm">{feat.name}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{feat.desc}</p>
                <div className="flex items-start gap-1.5 text-xs text-primary">
                  <span className="font-semibold">Why it matters:</span>
                  <span>{feat.why}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Strategic advantages grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <AdvantageCard icon={<Sparkles />} title={t('breakthroughTitle')} text="First product to close the stubble-burning-to-filter loop, converting a seasonal political crisis into a year-round procurement solution." color="text-[var(--gov-saffron)]" />
        <AdvantageCard icon={<Box />} title={t('differentiatorTitle')} text="Only ambient filtration system combining vortex + ESP + biofilter + circular-economy carbon in a single pole-mountable unit." color="text-primary" />
        <AdvantageCard icon={<Award />} title={t('wowTitle')} text="LED AQI ring + visible plume-capture + stubble backstory = minister photo-op + social-media-ready + politically irreversible." color="text-[var(--gov-green)]" />
        <AdvantageCard icon={<Cog />} title={t('scientificAdvantageTitle')} text="Each stage targets a distinct pollutant class (PM10/PM2.5/NOx/VOC) — defensible to IIT reviewers and CPCB scientists." color="text-[var(--gov-cyan)]" />
        <AdvantageCard icon={<Shield />} title={t('deploymentAdvantageTitle')} text="Pole-mountable, 65kg, no foundation, 4-hour install. 500-unit pilot deployable in 30 days with no road closures." color="text-primary" />
        <AdvantageCard icon={<IndianRupee />} title={t('costAdvantageTitle')} text="₹85,000 per unit vs ₹15L+ for fixed smog towers. 18-month payback via health-cost offsets alone." color="text-[var(--gov-green)]" />
        <AdvantageCard icon={<TrendingUp />} title={t('scalabilityTitle')} text="Modular architecture scales from 50-unit ward pilot to 25,000-unit megacity deployment with no design changes." color="text-[var(--gov-saffron)]" />
        <AdvantageCard icon={<Zap />} title="Operational Self-Sufficiency" text="Solar + piezo = zero grid power. Survives outages, requires no metering infrastructure, immune to electricity tariff politics." color="text-[var(--gov-cyan)]" />
        <AdvantageCard icon={<Leaf />} title="Citizen Engagement" text="Public LED ring + smartphone QR code = real-time AQI feedback creates environmental awareness momentum for the govt." color="text-[var(--gov-green)]" />
      </div>
    </div>
  )
}

function AdvantageCard({ icon, title, text, color }: { icon: React.ReactNode; title: string; text: string; color: string }) {
  return (
    <Card className="p-5 space-y-2 hover:shadow-md transition-shadow">
      <div className={`${color} mb-1`}>{icon}</div>
      <h4 className="font-semibold text-sm">{title}</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">{text}</p>
    </Card>
  )
}

function TowerDiagram() {
  return (
    <svg viewBox="0 0 200 360" className="w-48 h-72 sm:w-56 sm:h-80" xmlns="http://www.w3.org/2000/svg">
      {/* Solar canopy */}
      <rect x="40" y="20" width="120" height="14" rx="2" fill="#1a2847" />
      <rect x="42" y="22" width="116" height="10" fill="#00a0d2" opacity="0.7" />
      <text x="100" y="14" fontSize="7" fill="#1a2847" textAnchor="middle" fontWeight="600">SOLAR + LED AQI</text>

      {/* Tower body */}
      <rect x="70" y="40" width="60" height="280" rx="4" fill="#f4f4f5" stroke="#1a2847" strokeWidth="1.5" />

      {/* Stage 4 - Activated Carbon */}
      <rect x="72" y="44" width="56" height="60" fill="#1a2847" opacity="0.85" />
      <text x="100" y="68" fontSize="6" fill="white" textAnchor="middle" fontWeight="600">STAGE 4</text>
      <text x="100" y="78" fontSize="5.5" fill="white" textAnchor="middle">ACTIVATED</text>
      <text x="100" y="86" fontSize="5.5" fill="white" textAnchor="middle">CARBON</text>
      <text x="100" y="96" fontSize="5" fill="#FF9933" textAnchor="middle">stubble-derived</text>

      {/* Stage 3 - Moss biofilter */}
      <rect x="72" y="108" width="56" height="60" fill="#138808" opacity="0.85" />
      <text x="100" y="132" fontSize="6" fill="white" textAnchor="middle" fontWeight="600">STAGE 3</text>
      <text x="100" y="142" fontSize="5.5" fill="white" textAnchor="middle">MOSS</text>
      <text x="100" y="150" fontSize="5.5" fill="white" textAnchor="middle">BIOFILTER</text>
      <text x="100" y="160" fontSize="5" fill="white" textAnchor="middle">NOx / SOx</text>

      {/* Stage 2 - ESP */}
      <rect x="72" y="172" width="56" height="60" fill="#FF9933" opacity="0.85" />
      <text x="100" y="196" fontSize="6" fill="white" textAnchor="middle" fontWeight="600">STAGE 2</text>
      <text x="100" y="206" fontSize="5.5" fill="white" textAnchor="middle">ELECTROSTATIC</text>
      <text x="100" y="214" fontSize="5.5" fill="white" textAnchor="middle">PRECIPITATOR</text>
      <text x="100" y="224" fontSize="5" fill="white" textAnchor="middle">PM2.5 capture</text>

      {/* Stage 1 - Vortex */}
      <rect x="72" y="236" width="56" height="80" fill="#00a0d2" opacity="0.85" />
      <text x="100" y="262" fontSize="6" fill="white" textAnchor="middle" fontWeight="600">STAGE 1</text>
      <text x="100" y="272" fontSize="5.5" fill="white" textAnchor="middle">VORTEX</text>
      <text x="100" y="280" fontSize="5.5" fill="white" textAnchor="middle">PRE-SEPARATOR</text>
      <text x="100" y="290" fontSize="5" fill="white" textAnchor="middle">PM10 capture</text>
      {/* Vortex swirl */}
      <path d="M 85 300 Q 95 308 105 300 Q 115 308 110 312" stroke="white" strokeWidth="1.5" fill="none" opacity="0.7" />

      {/* Air intake arrows */}
      <path d="M 50 280 L 70 290" stroke="#1a2847" strokeWidth="1.2" markerEnd="url(#arrow)" />
      <path d="M 150 280 L 130 290" stroke="#1a2847" strokeWidth="1.2" markerEnd="url(#arrow)" />
      <text x="40" y="285" fontSize="6" fill="#1a2847" textAnchor="end">air</text>
      <text x="160" y="285" fontSize="6" fill="#1a2847">air</text>

      {/* Pole mount */}
      <rect x="95" y="320" width="10" height="40" fill="#1a2847" />
      <rect x="80" y="356" width="40" height="4" fill="#1a2847" />

      {/* Marker arrow */}
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#1a2847" />
        </marker>
      </defs>

      {/* Dimensions label */}
      <text x="180" y="180" fontSize="7" fill="#1a2847" textAnchor="end" fontWeight="600">3.0m</text>
      <line x1="175" y1="40" x2="175" y2="320" stroke="#1a2847" strokeWidth="0.8" markerStart="url(#arrow)" markerEnd="url(#arrow)" />
    </svg>
  )
}
