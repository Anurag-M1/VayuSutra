'use client'
import { useT } from '@/lib/useT'
import { usePortal } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Wind, Leaf, TrendingDown, Heart, IndianRupee, Trophy, MapPin, X, ChevronRight } from 'lucide-react'
import { computeCostBenefit } from '@/lib/data'
import { useState } from 'react'

export function CabinetMode() {
  const { t } = useT()
  const { setCabinetMode } = usePortal()
  const [slide, setSlide] = useState(0)

  // Citywide proposal: 5000 units, 10 years
  const citywide = computeCostBenefit(5000, 10)
  // Megacity target: 25000 units, 10 years
  const megacity = computeCostBenefit(25000, 10)

  const slides = [
    {
      title: t('cabinetTitle'),
      subtitle: t('cabinetSub'),
      content: <SlideIntro />,
    },
    {
      title: t('cabinetProblemTitle'),
      subtitle: 'Phase 1: Root Cause Analysis',
      content: <SlideProblem />,
    },
    {
      title: t('cabinetSolutionTitle'),
      subtitle: 'VayuSutra Junction Tower',
      content: <SlideSolution />,
    },
    {
      title: t('cabinetMvpTitle'),
      subtitle: '5-day build · ready July 1',
      content: <SlideMvp />,
    },
    {
      title: t('cabinetCostTitle'),
      subtitle: '₹85K/unit · 18-month payback',
      content: <SlideCost citywide={citywide} megacity={megacity} />,
    },
    {
      title: t('cabinetNextSteps'),
      subtitle: 'Recommended cabinet decision',
      content: <SlideDecision citywide={citywide} />,
    },
  ]

  const current = slides[slide]

  return (
    <div className="fixed inset-0 z-[100] bg-background flex flex-col">
      {/* Top bar */}
      <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground no-print">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary-foreground/10 flex items-center justify-center">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs uppercase tracking-wider opacity-80">{t('govBadge')}</div>
            <div className="font-semibold">{t('cabinetTitle')}</div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-xs opacity-80 hidden sm:block">
            Slide {slide + 1} / {slides.length}
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setCabinetMode(false)}
            className="text-primary-foreground hover:bg-primary-foreground/10"
          >
            <X className="w-4 h-4" /> {t('exitCabinet')}
          </Button>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1 bg-secondary no-print">
        <div
          className="h-full bg-[var(--gov-saffron)] transition-all"
          style={{ width: `${((slide + 1) / slides.length) * 100}%` }}
        />
      </div>

      {/* Slide content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-12 py-8 sm:py-12">
          <div className="mb-6 sm:mb-10">
            <div className="text-sm uppercase tracking-wider text-[var(--gov-saffron)] font-semibold mb-2">
              {current.subtitle}
            </div>
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-foreground">{current.title}</h1>
          </div>
          <div>{current.content}</div>
        </div>
      </div>

      {/* Bottom nav */}
      <div className="flex items-center justify-between p-4 border-t border-border bg-card no-print">
        <Button
          variant="outline"
          disabled={slide === 0}
          onClick={() => setSlide(Math.max(0, slide - 1))}
        >
          ← Previous
        </Button>
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setSlide(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                i === slide ? 'bg-primary w-6' : 'bg-muted-foreground/30'
              }`}
            />
          ))}
        </div>
        <Button
          disabled={slide === slides.length - 1}
          onClick={() => setSlide(Math.min(slides.length - 1, slide + 1))}
        >
          Next <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}

function SlideIntro() {
  const { t } = useT()
  return (
    <div className="space-y-8">
      <p className="text-lg sm:text-2xl text-muted-foreground leading-relaxed max-w-4xl">
        {t('heroDesc')}
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiBig icon={<Wind className="w-6 h-6" />} value="5,000 m³/hr" label="Air treated per unit" color="text-primary" />
        <KpiBig icon={<Leaf className="w-6 h-6" />} value="2.3 kg/day" label="Particulate removed" color="text-[var(--gov-saffron)]" />
        <KpiBig icon={<IndianRupee className="w-6 h-6" />} value="₹85,000" label="Per-unit cost" color="text-[var(--gov-green)]" />
        <KpiBig icon={<TrendingDown className="w-6 h-6" />} value="18 months" label="Payback period" color="text-[var(--gov-cyan)]" />
      </div>
    </div>
  )
}

function SlideProblem() {
  return (
    <div className="space-y-6">
      <p className="text-base sm:text-lg text-muted-foreground max-w-4xl leading-relaxed">
        Delhi loses <b className="text-foreground">₹72,000 crore annually</b> to air pollution — 8.5% of GSDP. The pollution is multi-source, and no single intervention has measurably reduced hotspot concentrations.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <ProblemCard stat="₹72,000 Cr" label="Annual economic loss" sub="8.5% of Delhi GSDP" />
        <ProblemCard stat="4,300" label="Deaths per 10µg/m³ PM2.5" sub="WHO mortality coefficient" />
        <ProblemCard stat="₹23 Cr" label="Connaught Place smog tower" sub="Negligible impact beyond 50m" />
        <ProblemCard stat="0" label="Effective existing solutions" sub="At mixed-source hotspots" />
      </div>
      <div className="bg-[var(--gov-saffron)]/10 border-l-4 border-[var(--gov-saffron)] p-4 sm:p-6 rounded">
        <p className="text-sm sm:text-base text-foreground">
          <b>The gap:</b> No existing technology simultaneously addresses PM10 (road dust), PM2.5 (vehicular), NOx (vehicle + industrial), AND the seasonal stubble-burning crisis — at the urban hotspot scale, in a single deployable unit.
        </p>
      </div>
    </div>
  )
}

function SlideSolution() {
  return (
    <div className="space-y-6">
      <p className="text-base sm:text-lg text-muted-foreground max-w-4xl leading-relaxed">
        VayuSutra is the first <b className="text-foreground">4-stage hybrid filtration unit</b> designed for Delhi's mixed-source hotspots — combining vortex, ESP, moss biofilter, and circular-economy activated carbon in a single pole-mountable, self-powered module.
      </p>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StageBig num="01" name="Vortex Pre-Separator" target="PM10" desc="Vehicle-wake-powered cyclonic capture" color="bg-[var(--gov-cyan)]" />
        <StageBig num="02" name="Electrostatic Precipitator" target="PM2.5" desc="Solar-charged, 5000 m³/hr" color="bg-[var(--gov-saffron)]" />
        <StageBig num="03" name="Moss Biofilter" target="NOx/SOx" desc="Native Delhi moss, self-irrigated" color="bg-[var(--gov-green)]" />
        <StageBig num="04" name="Activated Carbon" target="VOC" desc="Stubble-derived (circular economy)" color="bg-primary" />
      </div>
      <div className="bg-primary text-primary-foreground p-6 sm:p-8 rounded-lg">
        <div className="text-sm uppercase tracking-wider opacity-80 mb-2">Core breakthrough</div>
        <p className="text-lg sm:text-xl font-semibold">
          Agricultural stubble — the seasonal burning cause — becomes the filter media. One innovation, two pollution sources solved.
        </p>
      </div>
    </div>
  )
}

function SlideMvp() {
  const days = [
    { day: 1, title: 'Fabrication', desc: 'Steel tower + HDPE intake shroud' },
    { day: 2, title: 'ESP + Cyclone', desc: 'Stage 1 + 2 assembly + electrical' },
    { day: 3, title: 'Biofilter + Carbon', desc: 'Stage 3 + 4 integration + water' },
    { day: 4, title: 'Power System', desc: 'Solar + battery + piezo + controls' },
    { day: 5, title: 'Field Test', desc: 'Anand Vihar deployment + report' },
  ]
  return (
    <div className="space-y-6">
      <p className="text-base sm:text-lg text-muted-foreground max-w-4xl leading-relaxed">
        The MVP is built in <b className="text-foreground">5 days</b> using locally-sourced components from Delhi NCR suppliers. Total capex: <b className="text-foreground">₹85,000</b> per unit. Ready for cabinet demonstration by <b className="text-foreground">July 1, 2026</b>.
      </p>
      <div className="grid sm:grid-cols-5 gap-3">
        {days.map((d) => (
          <div key={d.day} className="border border-border rounded-lg p-4 text-center">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Day</div>
            <div className="text-3xl font-bold text-primary mb-2">{d.day}</div>
            <div className="font-semibold text-sm">{d.title}</div>
            <div className="text-xs text-muted-foreground mt-1">{d.desc}</div>
          </div>
        ))}
      </div>
      <div className="grid sm:grid-cols-3 gap-4 pt-4">
        <KpiBig icon={<Trophy className="w-5 h-5" />} value="₹85,000" label="Per-unit BOM cost" color="text-primary" />
        <KpiBig icon={<MapPin className="w-5 h-5" />} value="65 kg" label="Pole-mountable weight" color="text-[var(--gov-green)]" />
        <KpiBig icon={<Wind className="w-5 h-5" />} value="4 hrs" label="Installation time" color="text-[var(--gov-saffron)]" />
      </div>
    </div>
  )
}

function SlideCost({ citywide, megacity }: { citywide: any; megacity: any }) {
  return (
    <div className="space-y-6">
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <BigStat value="₹85K" label="Per-unit capex" sub="Inclusive of BOM + labor" color="text-primary" />
        <BigStat value="₹4.5K" label="Per-unit annual maintenance" sub="Moss + carbon recharge" color="text-[var(--gov-saffron)]" />
        <BigStat value="18 mo" label="Payback period" sub="Via health-cost offsets alone" color="text-[var(--gov-green)]" />
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-card border border-border rounded-lg p-6">
          <div className="text-xs uppercase tracking-wider text-muted-foreground mb-2">Phase 2 · Citywide (5,000 units, 10 yr)</div>
          <div className="grid grid-cols-2 gap-4">
            <CostStat label="Total capex" value={`₹${citywide.totalCost.toFixed(0)} Cr`} color="text-red-600" />
            <CostStat label="Total benefit" value={`₹${citywide.totalBenefit.toFixed(0)} Cr`} color="text-[var(--gov-green)]" />
            <CostStat label="Net ROI" value={`₹${citywide.netROI.toFixed(0)} Cr`} color="text-[var(--gov-green)]" />
            <CostStat label="Lives saved" value={`${citywide.livesSaved.toFixed(0)}`} color="text-primary" />
          </div>
        </div>
        <div className="bg-primary text-primary-foreground rounded-lg p-6">
          <div className="text-xs uppercase tracking-wider opacity-80 mb-2">Phase 3 · Megacity (25,000 units, 10 yr)</div>
          <div className="grid grid-cols-2 gap-4">
            <CostStat label="Total capex" value={`₹${megacity.totalCost.toFixed(0)} Cr`} color="text-primary-foreground" light />
            <CostStat label="Total benefit" value={`₹${megacity.totalBenefit.toFixed(0)} Cr`} color="text-primary-foreground" light />
            <CostStat label="Net ROI" value={`₹${megacity.netROI.toFixed(0)} Cr`} color="text-primary-foreground" light />
            <CostStat label="Lives saved" value={`${megacity.livesSaved.toFixed(0)}`} color="text-primary-foreground" light />
          </div>
        </div>
      </div>
    </div>
  )
}

function SlideDecision({ citywide }: { citywide: any }) {
  return (
    <div className="space-y-6">
      <div className="bg-[var(--gov-saffron)]/10 border-l-4 border-[var(--gov-saffron)] p-6 rounded">
        <div className="text-xs uppercase tracking-wider text-[var(--gov-saffron)] font-semibold mb-2">Recommended Cabinet Decision</div>
        <p className="text-xl sm:text-2xl font-bold text-foreground">
          Approve ₹{citywide.totalCost.toFixed(0)} Cr pilot allocation for 5,000-unit VayuSutra deployment across 12 priority hotspots.
        </p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <DecisionCard num="1" title="Approve" desc="₹425 Cr allocation for 5,000 units across 12 hotspots · August 2026 rollout" />
        <DecisionCard num="2" title="Mandate" desc="Stubble procurement program via Department of Agriculture for carbon filter supply" />
        <DecisionCard num="3" title="Audit" desc="IIT-Delhi independent impact assessment + 6-month cabinet review checkpoint" />
      </div>
      <div className="flex items-center gap-3 text-sm text-muted-foreground pt-4">
        <Heart className="w-4 h-4 text-red-600" />
        <span>
          Projected outcome: <b className="text-foreground">{citywide.livesSaved.toFixed(0)} lives saved</b> over 10 years, <b className="text-foreground">₹{citywide.netROI.toFixed(0)} Cr net ROI</b>, demonstrable 25%+ AQI reduction at hotspots.
        </span>
      </div>
    </div>
  )
}

function KpiBig({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  return (
    <div className="border border-border rounded-lg p-5 sm:p-6 bg-card">
      <div className={`${color} mb-2`}>{icon}</div>
      <div className={`text-3xl sm:text-4xl font-bold ${color}`}>{value}</div>
      <div className="text-xs sm:text-sm text-muted-foreground mt-1">{label}</div>
    </div>
  )
}

function ProblemCard({ stat, label, sub }: { stat: string; label: string; sub: string }) {
  return (
    <div className="border-l-4 border-red-500 pl-4 py-2">
      <div className="text-2xl sm:text-3xl font-bold text-red-600">{stat}</div>
      <div className="text-sm font-medium mt-1">{label}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{sub}</div>
    </div>
  )
}

function StageBig({ num, name, target, desc, color }: { num: string; name: string; target: string; desc: string; color: string }) {
  return (
    <div className="border border-border rounded-lg p-5 bg-card">
      <div className={`w-10 h-10 rounded ${color} text-white flex items-center justify-center font-bold mb-3`}>{num}</div>
      <div className="font-semibold">{name}</div>
      <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{target}</div>
      <div className="text-xs text-muted-foreground mt-2">{desc}</div>
    </div>
  )
}

function BigStat({ value, label, sub, color }: { value: string; label: string; sub: string; color: string }) {
  return (
    <div className="text-center border border-border rounded-lg p-5 bg-card">
      <div className={`text-3xl sm:text-4xl font-bold ${color}`}>{value}</div>
      <div className="text-sm font-medium mt-2">{label}</div>
      <div className="text-xs text-muted-foreground mt-1">{sub}</div>
    </div>
  )
}

function CostStat({ label, value, color, light }: { label: string; value: string; color: string; light?: boolean }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wider opacity-70">{label}</div>
      <div className={`text-xl sm:text-2xl font-bold ${color} mt-1`}>{value}</div>
    </div>
  )
}

function DecisionCard({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="border border-border rounded-lg p-5 bg-card">
      <div className="flex items-center gap-2 mb-2">
        <span className="w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">{num}</span>
        <span className="font-semibold">{title}</span>
      </div>
      <p className="text-xs text-muted-foreground leading-relaxed">{desc}</p>
    </div>
  )
}
