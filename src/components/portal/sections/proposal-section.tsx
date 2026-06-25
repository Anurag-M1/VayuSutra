'use client'
import { useT } from '@/lib/useT'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Download, IndianRupee, MapPin, Calendar, Target, CheckCircle2 } from 'lucide-react'
import { computeCostBenefit } from '@/lib/data'

export function ProposalSection() {
  const { t } = useT()

  // Pilot scenario: 500 units, 5 years
  const pilot = computeCostBenefit(500, 5)
  // Citywide scenario: 5000 units, 10 years
  const citywide = computeCostBenefit(5000, 10)

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('proposalTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('proposalSub')}</p>
      </div>

      {/* Executive Summary */}
      <Card className="p-6 space-y-4 bg-primary text-primary-foreground">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5" />
          <h3 className="text-lg font-semibold">{t('proposalExecTitle')}</h3>
        </div>
        <p className="text-sm leading-relaxed opacity-95">
          Delhi loses ₹72,000 crore annually to air pollution (8.5% of GSDP). Existing interventions — smog towers, mechanical sweepers, EV mandates — address isolated pollution vectors at high cost without measurable impact at hotspots. <b>VayuSutra Junction Tower</b> is a ₹85,000 modular 4-stage hybrid filtration unit designed for deployment at Delhi's 12 highest-pollution traffic junctions and market zones. Each unit removes 2.3 kg of particulate matter per day, operates off-grid via solar + piezoelectric harvesting, and uniquely converts agricultural stubble (the seasonal burning cause) into the activated carbon filter media — closing the loop on two pollution sources simultaneously. A 500-unit pilot in 3 critical wards yields ₹{pilot.netROI.toFixed(0)} Cr net ROI over 5 years, saves {pilot.livesSaved.toFixed(0)} lives, and provides a photogenic, citizen-visible demonstration of government action. The MVP is ready by July 1, 2026. Cabinet approval requested for ₹{pilot.totalCost.toFixed(0)} Cr pilot allocation.
        </p>
        <div className="pt-4 border-t border-primary-foreground/20 grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div>
            <div className="text-2xl font-bold">500</div>
            <div className="text-xs opacity-80">Pilot units</div>
          </div>
          <div>
            <div className="text-2xl font-bold">3 wards</div>
            <div className="text-xs opacity-80">Critical priority</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{pilot.livesSaved.toFixed(0)}</div>
            <div className="text-xs opacity-80">Lives saved (5yr)</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{pilot.paybackMonths.toFixed(0)} mo</div>
            <div className="text-xs opacity-80">Payback</div>
          </div>
        </div>
      </Card>

      {/* Problem & Solution */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Target className="w-5 h-5 text-[var(--gov-saffron)]" />
            <h3 className="font-semibold">{t('proposalProblemTitle')}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Delhi's pollution is multi-source: vehicular (28% PM2.5), road dust (42% PM10), construction (18% PM10), industrial, biomass, and secondary aerosols. Mixed hotspots — traffic junctions and market zones — experience 2-3× ambient PM due to compounding of resuspended dust and idling-vehicle exhaust. No existing single-technology solution addresses both PM10 and PM2.5 at these hotspots. Smog towers (Connaught Place, ₹23 Cr) showed negligible effect beyond 50m. Mechanical sweepers miss fine PM. EV transition is a 10-year horizon. Citizens need visible, measurable, immediate relief.
          </p>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-[var(--gov-green)]" />
            <h3 className="font-semibold">{t('proposalSolutionTitle')}</h3>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            VayuSutra Junction Tower: a 3m tall, 65kg pole-mountable 4-stage hybrid filtration unit. Each unit removes 2.3 kg PM/day, treating 5,000 m³/hr of air. Stages: (1) vortex pre-separator for PM10 using traffic-induced turbulence; (2) solar-charged ESP for PM2.5; (3) native Delhi moss biofilter for NOx/SOx; (4) activated carbon derived from agricultural stubble — the same crop residue otherwise burned in Punjab/Haryana. Self-powered via 200W solar + piezoelectric strips harvesting vehicle braking energy. Pole-mountable on existing traffic signal poles, 4-hour install, no foundation. ₹85,000 per unit, 18-month payback via health-cost offsets alone.
          </p>
        </Card>
      </div>

      {/* Technical Architecture */}
      <Card className="p-5 space-y-3">
        <h3 className="font-semibold">{t('proposalTechTitle')}</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">Stage 1: Vortex</div>
            <div className="text-muted-foreground">Centrifugal PM10 separation. Cyclonic chamber, no moving parts, vehicle wake-powered.</div>
          </div>
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">Stage 2: ESP</div>
            <div className="text-muted-foreground">12V DC, 8kV corona, 5000 m³/hr. Solar-charged. Captures PM2.5 + tire/brake wear.</div>
          </div>
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">Stage 3: Moss</div>
            <div className="text-muted-foreground">Native Delhi moss (Hyophila involuta). Biofiltration of NOx, SOx. Self-irrigated.</div>
          </div>
          <div className="border border-border rounded p-3">
            <div className="font-semibold mb-1">Stage 4: Carbon</div>
            <div className="text-muted-foreground">8kg activated carbon from paddy stubble. VOC + odor adsorption. Circular economy.</div>
          </div>
        </div>
      </Card>

      {/* MVP plan + cost analysis */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t('proposalMvpTitle')}</h3>
          </div>
          <ol className="space-y-2 text-sm">
            <li className="flex gap-2">
              <Badge variant="outline" className="text-xs">Day 1-2</Badge>
              <span className="text-muted-foreground">Fabrication + ESP/cyclone assembly at Okhla workshop</span>
            </li>
            <li className="flex gap-2">
              <Badge variant="outline" className="text-xs">Day 3</Badge>
              <span className="text-muted-foreground">Biofilter + carbon stage integration</span>
            </li>
            <li className="flex gap-2">
              <Badge variant="outline" className="text-xs">Day 4</Badge>
              <span className="text-muted-foreground">Power system + piezo integration</span>
            </li>
            <li className="flex gap-2">
              <Badge variant="outline" className="text-xs">Day 5</Badge>
              <span className="text-muted-foreground">Field test at Anand Vihar junction, performance report</span>
            </li>
            <li className="flex gap-2">
              <Badge variant="outline" className="text-xs">By Jul 1</Badge>
              <span className="text-muted-foreground">MVP demonstrated to DPCC + cabinet ministers</span>
            </li>
          </ol>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <IndianRupee className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t('proposalCostTitle')}</h3>
          </div>
          <table className="w-full text-xs">
            <tbody className="divide-y divide-border/40">
              <tr>
                <td className="py-1.5">Per-unit capex (BOM + labor)</td>
                <td className="py-1.5 text-right font-mono font-semibold">₹85,000</td>
              </tr>
              <tr>
                <td className="py-1.5">Annual maintenance per unit</td>
                <td className="py-1.5 text-right font-mono">₹4,500</td>
              </tr>
              <tr>
                <td className="py-1.5">Pilot (500 units, 5 yr) total capex</td>
                <td className="py-1.5 text-right font-mono font-semibold">₹{pilot.totalCost.toFixed(1)} Cr</td>
              </tr>
              <tr>
                <td className="py-1.5">Pilot 5-year benefit (health + tourism + productivity)</td>
                <td className="py-1.5 text-right font-mono text-[var(--gov-green)] font-semibold">₹{pilot.totalBenefit.toFixed(1)} Cr</td>
              </tr>
              <tr>
                <td className="py-1.5">Pilot net ROI</td>
                <td className="py-1.5 text-right font-mono text-[var(--gov-green)] font-bold">₹{pilot.netROI.toFixed(1)} Cr</td>
              </tr>
              <tr>
                <td className="py-1.5">Citywide (5,000 units, 10 yr) net ROI</td>
                <td className="py-1.5 text-right font-mono text-[var(--gov-green)] font-bold">₹{citywide.netROI.toFixed(0)} Cr</td>
              </tr>
            </tbody>
          </table>
        </Card>
      </div>

      {/* Deployment strategy */}
      <Card className="p-5 space-y-3">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          <h3 className="font-semibold">{t('proposalDeployTitle')}</h3>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 text-sm">
          <div className="border-l-2 border-[var(--gov-saffron)] pl-3">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Phase 1 · Aug 2026</div>
            <div className="font-semibold mb-1">Pilot · 500 units</div>
            <div className="text-xs text-muted-foreground">3 critical wards: Anand Vihar, ITO, Connaught Place. 4-week install. CPCB-monitored impact study.</div>
          </div>
          <div className="border-l-2 border-primary pl-3">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Phase 2 · 2027</div>
            <div className="font-semibold mb-1">District · 5,000 units</div>
            <div className="text-xs text-muted-foreground">All 12 identified hotspots. Concurrent farmer procurement program for stubble supply.</div>
          </div>
          <div className="border-l-2 border-[var(--gov-green)] pl-3">
            <div className="text-xs uppercase tracking-wider text-muted-foreground mb-1">Phase 3 · 2028-30</div>
            <div className="font-semibold mb-1">Megacity · 25,000 units</div>
            <div className="text-xs text-muted-foreground">Citywide coverage. Licensing to other NCR cities (Noida, Gurgaon, Faridabad). Export to other state govts.</div>
          </div>
        </div>
      </Card>

      {/* Environmental impact */}
      <Card className="p-5 space-y-3 bg-[var(--gov-green)]/5 border-[var(--gov-green)]/30">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-[var(--gov-green)]" />
          <h3 className="font-semibold">{t('proposalImpactTitle')}</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <ImpactStat label="PM removed (citywide, annual)" value="21,000 kg" />
          <ImpactStat label="AQI reduction at hotspots" value="38%" />
          <ImpactStat label="Lives saved (citywide, 10yr)" value={`${citywide.livesSaved.toFixed(0)}`} />
          <ImpactStat label="Stubble diverted from burning" value="1,200 tons/yr" />
        </div>
        <p className="text-xs text-muted-foreground pt-2">
          Stubble diversion calc: 25,000 units × 8kg carbon × 2 recharges/yr × ~3kg raw stubble per kg carbon = 1,200 tons. Addresses ~0.5% of stubble burning — combined with decomposer program, achieves measurable seasonal AQI impact.
        </p>
      </Card>

      {/* Pilot proposal + download */}
      <Card className="p-6 space-y-4">
        <h3 className="text-lg font-semibold">{t('proposalPilotTitle')}</h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p><b className="text-foreground">Request:</b> ₹{pilot.totalCost.toFixed(0)} Cr cabinet allocation for 500-unit pilot across 3 critical-ward hotspots (Anand Vihar, ITO Crossing, Connaught Place) over August-September 2026.</p>
          <p><b className="text-foreground">Deliverables:</b> 500 deployed units, CPCB-validated impact study, performance dashboard, public launch event with Hon'ble CM, citizen feedback report.</p>
          <p><b className="text-foreground">Success metrics:</b> 25%+ PM2.5 reduction at pilot zones (vs control), 80%+ citizen awareness, demonstrable ROI within 18 months.</p>
          <p><b className="text-foreground">Risk mitigation:</b> ₹2 Cr contingency for filter media replacement, IIT-Delhi independent audit, 6-month review checkpoint.</p>
        </div>
        <div className="pt-4 border-t border-border flex flex-col sm:flex-row gap-3">
          <Button size="lg" className="gap-2">
            <Download className="w-4 h-4" />
            {t('proposalDownload')}
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href="/VayuSutra-Executive-Brief.pdf" target="_blank" rel="noreferrer" className="gap-2">
              <FileText className="w-4 h-4" />
              View Executive Brief (PDF)
            </a>
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          The executive brief (10 pages, Hindi + English) will be available at <code className="bg-secondary px-1.5 py-0.5 rounded">/home/z/my-project/download/VayuSutra-Executive-Brief.pdf</code> after generation.
        </p>
      </Card>
    </div>
  )
}

function ImpactStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center p-3 bg-card rounded border border-border">
      <div className="text-2xl font-bold text-[var(--gov-green)]">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  )
}
