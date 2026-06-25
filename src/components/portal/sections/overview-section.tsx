'use client'
import { useT } from '@/lib/useT'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { pollutionSources } from '@/lib/data'
import { TrendingDown, AlertTriangle, IndianRupee, Calendar } from 'lucide-react'

export function OverviewSection() {
  const { t } = useT()

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('overviewTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('overviewSub')}</p>
      </div>

      {/* Sources breakdown */}
      <Card className="p-6 space-y-5">
        <div className="flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">{t('sourcesTitle')}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{t('sourcesDesc')}</p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left">
                <th className="py-2 pr-3 font-semibold">Source</th>
                <th className="py-2 px-3 font-semibold text-center">PM2.5 %</th>
                <th className="py-2 px-3 font-semibold text-center">PM10 %</th>
                <th className="py-2 px-3 font-semibold text-right">Economic Impact</th>
                <th className="py-2 pl-3 font-semibold">Existing Solutions & Why They Fail</th>
              </tr>
            </thead>
            <tbody>
              {pollutionSources.map((src) => (
                <tr key={src.source} className="border-b border-border/60 align-top">
                  <td className="py-3 pr-3 font-medium">{src.source}</td>
                  <td className="py-3 px-3 text-center">
                    <Badge variant="outline" className="bg-accent/30">{src.pm25}%</Badge>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <Badge variant="outline" className="bg-accent/30">{src.pm10}%</Badge>
                  </td>
                  <td className="py-3 px-3 text-right font-mono text-xs">{src.economicImpact}</td>
                  <td className="py-3 pl-3 text-xs text-muted-foreground">
                    <div className="mb-1"><span className="font-medium text-foreground">Current:</span> {src.existingSolution}</div>
                    <div><span className="font-medium text-destructive">Gap:</span> {src.whyFails}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* PM2.5 vs PM10 visualizations */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[var(--gov-saffron)]" />
            <h3 className="text-lg font-semibold">{t('pm25Title')}</h3>
          </div>
          <div className="space-y-2.5">
            {pollutionSources
              .slice()
              .sort((a, b) => b.pm25 - a.pm25)
              .map((src) => (
                <div key={src.source} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium">{src.source}</span>
                    <span className="text-muted-foreground">{src.pm25}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--gov-saffron)] rounded-full transition-all"
                      style={{ width: `${(src.pm25 / 30) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </Card>

        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-[var(--gov-cyan)]" />
            <h3 className="text-lg font-semibold">{t('pm10Title')}</h3>
          </div>
          <div className="space-y-2.5">
            {pollutionSources
              .slice()
              .sort((a, b) => b.pm10 - a.pm10)
              .map((src) => (
                <div key={src.source} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium">{src.source}</span>
                    <span className="text-muted-foreground">{src.pm10}%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--gov-cyan)] rounded-full transition-all"
                      style={{ width: `${(src.pm10 / 45) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
          </div>
        </Card>
      </div>

      {/* Seasonal */}
      <Card className="p-6 space-y-3">
        <div className="flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">{t('seasonalTitle')}</h3>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">{t('seasonalDesc')}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <SeasonPill season="Winter" months="Nov-Feb" peak="PM2.5 spike" color="bg-blue-50 text-blue-700 border-blue-200" />
          <SeasonPill season="Pre-monsoon" months="Mar-Jun" peak="PM10 dust storms" color="bg-amber-50 text-amber-700 border-amber-200" />
          <SeasonPill season="Monsoon" months="Jul-Sep" peak="Natural cleansing" color="bg-emerald-50 text-emerald-700 border-emerald-200" />
          <SeasonPill season="Stubble" months="Oct-Nov" peak="Acute episode" color="bg-red-50 text-red-700 border-red-200" />
        </div>
      </Card>

      {/* Economic */}
      <Card className="p-6 space-y-3 bg-primary text-primary-foreground">
        <div className="flex items-center gap-2">
          <IndianRupee className="w-5 h-5" />
          <h3 className="text-lg font-semibold">{t('economicTitle')}</h3>
        </div>
        <p className="text-sm text-primary-foreground/90 leading-relaxed">{t('economicDesc')}</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
          <EconStat value="₹72,000 Cr" label="Annual cost to Delhi" />
          <EconStat value="8.5%" label="of Delhi GSDP" />
          <EconStat value="4,300" label="Deaths per 10µg/m³ PM2.5" />
          <EconStat value="₹3,200 Cr" label="Saving per 10µg/m³ cut" />
        </div>
      </Card>
    </div>
  )
}

function SeasonPill({ season, months, peak, color }: { season: string; months: string; peak: string; color: string }) {
  return (
    <div className={`rounded-lg border p-3 ${color}`}>
      <div className="text-sm font-semibold">{season}</div>
      <div className="text-xs opacity-80">{months}</div>
      <div className="text-xs mt-1 font-medium">{peak}</div>
    </div>
  )
}

function EconStat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center">
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-xs text-primary-foreground/80 mt-1">{label}</div>
    </div>
  )
}
