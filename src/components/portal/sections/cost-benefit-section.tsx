'use client'
import { useT } from '@/lib/useT'
import { usePortal } from '@/lib/store'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import { computeCostBenefit, costBenefit } from '@/lib/data'
import { IndianRupee, TrendingUp, Heart, Clock, BarChart3 } from 'lucide-react'
import {
  BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid, Legend, PieChart, Pie, Cell,
} from 'recharts'

export function CostBenefitSection() {
  const { t } = useT()
  const { cbUnits, cbYears, setCbUnits, setCbYears } = usePortal()

  const result = computeCostBenefit(cbUnits, cbYears)

  const barData = [
    { name: 'Health', value: Number(result.healthSaved.toFixed(1)), color: '#1a2847' },
    { name: 'Tourism', value: Number(result.tourismGain.toFixed(1)), color: '#FF9933' },
    { name: 'Productivity', value: Number(result.productivityGain.toFixed(1)), color: '#138808' },
    { name: 'Cost', value: Number(-result.totalCost.toFixed(1)), color: '#dc2626' },
  ]

  const pieData = [
    { name: 'Health Savings', value: result.healthSaved, color: '#1a2847' },
    { name: 'Tourism Recovery', value: result.tourismGain, color: '#FF9933' },
    { name: 'Productivity Gain', value: result.productivityGain, color: '#138808' },
  ].filter((d) => d.value > 0)

  const scenarios = [
    { label: t('cbScenario1'), units: 50 },
    { label: t('cbScenario2'), units: 500 },
    { label: t('cbScenario3'), units: 5000 },
    { label: t('cbScenario4'), units: 25000 },
  ]

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('cbTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('cbSub')}</p>
      </div>

      {/* Scenario presets */}
      <Card className="p-4">
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">{t('cbScenarios')}</div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {scenarios.map((s) => (
            <Button
              key={s.units}
              variant={cbUnits === s.units ? 'default' : 'outline'}
              size="sm"
              className="h-auto py-2 text-xs justify-start whitespace-normal"
              onClick={() => setCbUnits(s.units)}
            >
              {s.label}
            </Button>
          ))}
        </div>
      </Card>

      {/* Sliders */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-5 space-y-4">
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-sm font-semibold">{t('cbUnits')}</label>
              <span className="text-2xl font-bold text-primary">{cbUnits.toLocaleString('en-IN')}</span>
            </div>
            <Slider
              value={[cbUnits]}
              min={10}
              max={25000}
              step={10}
              onValueChange={(v) => setCbUnits(v[0])}
              className="py-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>10 (pilot)</span>
              <span>25,000 (megacity)</span>
            </div>
          </div>
        </Card>

        <Card className="p-5 space-y-4">
          <div>
            <div className="flex justify-between items-baseline mb-2">
              <label className="text-sm font-semibold">{t('cbYears')}</label>
              <span className="text-2xl font-bold text-primary">{cbYears} yrs</span>
            </div>
            <Slider
              value={[cbYears]}
              min={1}
              max={20}
              step={1}
              onValueChange={(v) => setCbYears(v[0])}
              className="py-2"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>1 year</span>
              <span>20 years</span>
            </div>
          </div>
        </Card>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          icon={<IndianRupee />}
          value={`₹${result.totalBenefit.toFixed(0)} Cr`}
          label={t('cbTotalBenefit')}
          color="text-[var(--gov-green)]"
        />
        <KpiCard
          icon={<IndianRupee />}
          value={`₹${result.totalCost.toFixed(0)} Cr`}
          label={t('cbTotalCost')}
          color="text-red-600"
        />
        <KpiCard
          icon={<TrendingUp />}
          value={`₹${result.netROI.toFixed(0)} Cr`}
          label={t('cbNetROI')}
          color={result.netROI > 0 ? 'text-[var(--gov-green)]' : 'text-red-600'}
        />
        <KpiCard
          icon={<Clock />}
          value={`${result.paybackMonths.toFixed(0)} mo`}
          label={t('cbPayback')}
          color="text-primary"
        />
      </div>

      {/* Detailed metrics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <DetailStat label={t('cbHealthCost')} value={`₹${result.healthSaved.toFixed(1)} Cr`} />
        <DetailStat label={t('cbTourismGain')} value={`₹${result.tourismGain.toFixed(1)} Cr`} />
        <DetailStat label={t('cbProductivityGain')} value={`₹${result.productivityGain.toFixed(1)} Cr`} />
        <DetailStat label={t('cbCostPerLife')} value={`₹${result.costPerLife.toFixed(1)} L`} />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <BarChart3 className="w-4 h-4 text-primary" />
            <h3 className="font-semibold text-sm">Cost vs Benefit Breakdown</h3>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={barData} margin={{ top: 10, right: 10, left: 0, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.06)" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip
                formatter={(v: number) => [`₹${Math.abs(v).toFixed(1)} Cr`, 'Value']}
                contentStyle={{ fontSize: 12, borderRadius: 8, border: '1px solid #e5e7eb' }}
              />
              <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                {barData.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-4 h-4 text-[var(--gov-saffron)]" />
            <h3 className="font-semibold text-sm">Benefit Composition</h3>
          </div>
          {pieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  innerRadius={50}
                  paddingAngle={2}
                  label={(entry: any) => `${entry.name}: ₹${entry.value.toFixed(0)} Cr`}
                  labelLine={false}
                  style={{ fontSize: 11 }}
                >
                  {pieData.map((d, i) => <Cell key={i} fill={d.color} />)}
                </Pie>
                <Tooltip
                  formatter={(v: number) => [`₹${v.toFixed(1)} Cr`, 'Value']}
                  contentStyle={{ fontSize: 12, borderRadius: 8 }}
                />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[280px] flex items-center justify-center text-sm text-muted-foreground">Adjust units to see breakdown</div>
          )}
        </Card>
      </div>

      {/* Assumptions */}
      <Card className="p-5 space-y-3 bg-secondary/30">
        <h3 className="font-semibold text-sm">Methodology & Assumptions</h3>
        <ul className="text-xs text-muted-foreground space-y-1.5 list-disc pl-5">
          <li>Per-unit cost: ₹{costBenefit.perUnitCost.toLocaleString('en-IN')} + ₹{costBenefit.perUnitAnnualMaintenance.toLocaleString('en-IN')}/yr maintenance</li>
          <li>Each unit removes {costBenefit.pmReductionPerUnit} kg PM/day → {costBenefit.pmReductionPerUnit * 365} kg PM/year</li>
          <li>Health savings: ₹{costBenefit.annualHealthCostPerKgPM.toLocaleString('en-IN')} per kg PM removed (World Bank / HEI methodology)</li>
          <li>Tourism recovery: ₹{costBenefit.annualTourismGainPer1000Units} Cr per 1,000 units per year (Ministry of Tourism data)</li>
          <li>Productivity gain: ₹{costBenefit.annualProductivityGainPer1000Units} Cr per 1,000 units per year (MoSPI labor statistics)</li>
          <li>Lives saved: {costBenefit.livesSavedPer1000UnitsPerYear} per 1,000 units per year (WHO PM2.5 mortality coefficients)</li>
        </ul>
      </Card>
    </div>
  )
}

function KpiCard({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  return (
    <Card className="p-4 space-y-2 hover:shadow-md transition-shadow">
      <div className={`${color} flex items-center gap-1.5`}>
        <span className="[&>svg]:w-3.5 [&>svg]:h-3.5">{icon}</span>
        <span className="text-[10px] uppercase tracking-wider opacity-70">Live</span>
      </div>
      <div className={`text-xl sm:text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-muted-foreground">{label}</div>
    </Card>
  )
}

function DetailStat({ label, value }: { label: string; value: string }) {
  return (
    <Card className="p-3 space-y-1">
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-base font-semibold font-mono">{value}</div>
    </Card>
  )
}
