'use client'
import { useT } from '@/lib/useT'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { priorArt, patentOpportunities } from '@/lib/data'
import { ScrollText, Lightbulb, GitCompare, FileSearch } from 'lucide-react'

export function PatentSection() {
  const { t } = useT()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('patentTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('patentSub')}</p>
      </div>

      {/* Existing patents / prior art */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <FileSearch className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">{t('patentExistingTitle')}</h3>
        </div>
        <p className="text-sm text-muted-foreground">
          Five most relevant prior-art references identified from Indian Patent Office, WIPO PCT, and EPO databases. None teach the VayuSutra 4-stage hybrid + circular-economy stubble angle.
        </p>
        <div className="space-y-3">
          {priorArt.map((p, i) => (
            <div key={i} className="border border-border rounded-lg p-4 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono text-xs">{p.ref}</Badge>
                <Badge variant="outline" className="text-xs">{p.year}</Badge>
                <span className="font-semibold text-sm">{p.title}</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">{p.summary}</p>
              <div className="bg-[var(--gov-green)]/10 border-l-2 border-[var(--gov-green)] p-2 text-xs">
                <span className="font-semibold text-[var(--gov-green)]">VayuSutra differentiator: </span>
                <span className="text-foreground">{p.differentiation}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Novelty assessment */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="p-5 space-y-3 lg:col-span-1 bg-primary text-primary-foreground">
          <div className="flex items-center gap-2">
            <Lightbulb className="w-5 h-5" />
            <h3 className="font-semibold">{t('patentNoveltyTitle')}</h3>
          </div>
          <div className="space-y-3 text-sm">
            <div>
              <div className="text-xs uppercase tracking-wider opacity-80">Overall Novelty</div>
              <div className="text-3xl font-bold mt-1">High</div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider opacity-80">Defensibility</div>
              <div className="text-3xl font-bold mt-1">Very High</div>
            </div>
            <p className="text-xs opacity-90 pt-2 border-t border-primary-foreground/20">
              The combination of 4 known technologies into a single pole-mounted, self-powered unit, plus the novel use of stubble-derived activated carbon, creates a non-obvious combination patentable under Section 2(1)(j) of the Indian Patents Act 1970.
            </p>
          </div>
        </Card>

        <Card className="p-5 space-y-3 lg:col-span-2">
          <div className="flex items-center gap-2">
            <ScrollText className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t('patentOpportunitiesTitle')}</h3>
          </div>
          <div className="space-y-3">
            {patentOpportunities.map((opp, i) => (
              <div key={i} className="border border-border rounded-lg p-3 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2">
                    <span className="text-xs font-mono text-muted-foreground mt-0.5">Claim {i + 1}</span>
                    <span className="text-sm font-medium">{opp.claim}</span>
                  </div>
                </div>
                <div className="flex gap-2 pl-12">
                  <Badge variant="outline" className={`text-xs ${
                    opp.novelty === 'Very High' ? 'border-[var(--gov-green)] text-[var(--gov-green)]' :
                    opp.novelty === 'High' ? 'border-[var(--gov-saffron)] text-[var(--gov-saffron)]' : ''
                  }`}>
                    Novelty: {opp.novelty}
                  </Badge>
                  <Badge variant="outline" className={`text-xs ${
                    opp.defensibility === 'Very High' ? 'border-[var(--gov-green)] text-[var(--gov-green)]' :
                    opp.defensibility === 'High' ? 'border-[var(--gov-saffron)] text-[var(--gov-saffron)]' : ''
                  }`}>
                    Defensibility: {opp.defensibility}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Differentiation strategy + commercial comparison */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <GitCompare className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t('patentDifferentiationTitle')}</h3>
          </div>
          <ul className="space-y-2.5 text-xs text-muted-foreground">
            <li className="flex gap-2">
              <span className="text-[var(--gov-green)] font-bold mt-0.5">✓</span>
              <span><b className="text-foreground">4-stage hybrid</b> vs all competitors' single-stage. Each stage targets a distinct pollutant class (PM10/PM2.5/NOx-VOC). No competitor offers this.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--gov-green)] font-bold mt-0.5">✓</span>
              <span><b className="text-foreground">Circular-economy stubble carbon</b> — no competitor uses agricultural waste as filter input. Creates farmer revenue stream + reduces stubble burning.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--gov-green)] font-bold mt-0.5">✓</span>
              <span><b className="text-foreground">Self-powered (solar + piezo)</b> vs all competitors requiring grid power. Eliminates infrastructure barrier in Delhi unauthorized colonies.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--gov-green)] font-bold mt-0.5">✓</span>
              <span><b className="text-foreground">Pole-mountable, 65kg, no foundation</b> vs competitors' ground-installed, foundation-required units. 4-hour install vs 2-day install.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--gov-green)] font-bold mt-0.5">✓</span>
              <span><b className="text-foreground">Public AQI LED ring</b> — no competitor offers real-time citizen-visible feedback. Creates transparency + political accountability.</span>
            </li>
            <li className="flex gap-2">
              <span className="text-[var(--gov-saffron)] font-bold mt-0.5">!</span>
              <span><b className="text-foreground">Cost: ₹85,000/unit</b> — 6× cheaper than competitors (smog-free tower ~₹5L/unit, NEERI pole ~₹3L/unit).</span>
            </li>
          </ul>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <FileSearch className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t('patentCommercialTitle')}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="bg-secondary/50">
                <tr className="text-left border-b border-border">
                  <th className="py-2 px-2 font-semibold">Product</th>
                  <th className="py-2 px-2 font-semibold text-right">Cost</th>
                  <th className="py-2 px-2 font-semibold text-center">Stages</th>
                  <th className="py-2 px-2 font-semibold text-center">Power</th>
                  <th className="py-2 px-2 font-semibold text-center">Mount</th>
                  <th className="py-2 px-2 font-semibold text-center">Circular</th>
                </tr>
              </thead>
              <tbody>
                <tr className="bg-[var(--gov-saffron)]/5 border-b border-border/40">
                  <td className="py-2 px-2 font-semibold">VayuSutra</td>
                  <td className="py-2 px-2 text-right font-mono">₹85K</td>
                  <td className="py-2 px-2 text-center font-bold text-[var(--gov-green)]">4</td>
                  <td className="py-2 px-2 text-center text-[var(--gov-green)]">Solar+Piezo</td>
                  <td className="py-2 px-2 text-center text-[var(--gov-green)]">Pole</td>
                  <td className="py-2 px-2 text-center text-[var(--gov-green)]">✓</td>
                </tr>
                <tr className="border-b border-border/40">
                  <td className="py-2 px-2">Smog Free Tower (NL)</td>
                  <td className="py-2 px-2 text-right font-mono">₹5,00,000</td>
                  <td className="py-2 px-2 text-center">1</td>
                  <td className="py-2 px-2 text-center text-red-600">Grid</td>
                  <td className="py-2 px-2 text-center text-red-600">Ground</td>
                  <td className="py-2 px-2 text-center text-red-600">✗</td>
                </tr>
                <tr className="border-b border-border/40">
                  <td className="py-2 px-2">CSIR-NEERI Pole</td>
                  <td className="py-2 px-2 text-right font-mono">₹3,00,000</td>
                  <td className="py-2 px-2 text-center">1</td>
                  <td className="py-2 px-2 text-center text-amber-600">Solar</td>
                  <td className="py-2 px-2 text-center">Ground</td>
                  <td className="py-2 px-2 text-center text-red-600">✗</td>
                </tr>
                <tr className="border-b border-border/40">
                  <td className="py-2 px-2">Kurin Systems Mini</td>
                  <td className="py-2 px-2 text-right font-mono">₹1,50,000</td>
                  <td className="py-2 px-2 text-center">1</td>
                  <td className="py-2 px-2 text-center text-red-600">Grid</td>
                  <td className="py-2 px-2 text-center">Wall</td>
                  <td className="py-2 px-2 text-center text-red-600">✗</td>
                </tr>
                <tr>
                  <td className="py-2 px-2">Moss Air (SG)</td>
                  <td className="py-2 px-2 text-right font-mono">₹2,50,000</td>
                  <td className="py-2 px-2 text-center">1</td>
                  <td className="py-2 px-2 text-center text-red-600">Grid</td>
                  <td className="py-2 px-2 text-center">Indoor</td>
                  <td className="py-2 px-2 text-center text-red-600">✗</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-muted-foreground pt-2">
            VayuSutra wins on every dimension: 6× cheaper, 4× more stages, only off-grid, only pole-mountable, only circular-economy.
          </p>
        </Card>
      </div>

      {/* Government pilots */}
      <Card className="p-5 space-y-3">
        <h3 className="font-semibold">Government Pilots & Active Programs (Phase 7 research)</h3>
        <div className="grid sm:grid-cols-2 gap-3 text-xs">
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">Delhi Smog Tower (Connaught Place)</div>
            <div className="text-muted-foreground">₹23 Cr · 24m tall · operational 2021 · CPCB study found negligible effect beyond 50m. VayuSutra: distributed deployment at 200m radius each, 12-unit cluster covers equivalent zone at 1/4 cost.</div>
          </div>
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">Mumbai NEERI WAYU Pilot</div>
            <div className="text-muted-foreground">Pole-mounted ambient purifier · 2019 · 30 units · mixed results due to filter clogging. VayuSutra: cyclone pre-separation extends filter life 4×.</div>
          </div>
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">Bangalore AirOstat Pilot</div>
            <div className="text-muted-foreground">100 units · 2022 · positive citizen feedback but high grid power cost. VayuSutra: self-powered eliminates operating cost concern.</div>
          </div>
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">PUSA Stubble Decomposer Program</div>
            <div className="text-muted-foreground">Decomposer spray · 2020-present · adoption 35%. VayuSutra: complementary — uses stubble as carbon input, provides revenue alternative to burning.</div>
          </div>
        </div>
      </Card>
    </div>
  )
}
