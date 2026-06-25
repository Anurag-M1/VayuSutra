'use client'
import { useT } from '@/lib/useT'
import { usePortal } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ArrowRight, MapPin, Calendar, IndianRupee, Activity, Wind, Leaf, Zap } from 'lucide-react'

export function HeroSection() {
  const { t } = useT()
  const { setSection } = usePortal()

  return (
    <section className="relative overflow-hidden gov-gradient border-b border-border">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 py-12 sm:py-16 lg:py-20">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/80 border border-accent-foreground/10 text-xs sm:text-sm font-medium text-primary">
              <Calendar className="w-3.5 h-3.5" />
              {t('heroBadge')}
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-foreground leading-[1.1] tracking-tight">
              {t('heroTitle')}
            </h2>

            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
              {t('heroDesc')}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => setSection('innovation')}
                className="gap-2"
              >
                {t('heroCtaPrimary')}
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setSection('simulation')}
                className="gap-2"
              >
                <MapPin className="w-4 h-4" />
                {t('heroCtaSecondary')}
              </Button>
            </div>
          </div>

          {/* Right stats card */}
          <div className="lg:col-span-5">
            <Card className="p-6 shadow-lg border-2 border-primary/10 bg-card/80 backdrop-blur">
              <div className="text-xs uppercase tracking-wider text-muted-foreground font-medium mb-4">
                VayuSutra Junction Tower · Key Specs
              </div>
              <div className="grid grid-cols-2 gap-4">
                <StatCard
                  icon={<Activity className="w-4 h-4" />}
                  value={t('heroStat1')}
                  label={t('heroStat1Label')}
                  color="text-primary"
                />
                <StatCard
                  icon={<Wind className="w-4 h-4" />}
                  value={t('heroStat2')}
                  label={t('heroStat2Label')}
                  color="text-[var(--gov-saffron)]"
                />
                <StatCard
                  icon={<IndianRupee className="w-4 h-4" />}
                  value={t('heroStat3')}
                  label={t('heroStat3Label')}
                  color="text-[var(--gov-green)]"
                />
                <StatCard
                  icon={<Zap className="w-4 h-4" />}
                  value={t('heroStat4')}
                  label={t('heroStat4Label')}
                  color="text-[var(--gov-cyan)]"
                />
              </div>
              <div className="mt-4 pt-4 border-t border-border flex items-center gap-2 text-xs text-muted-foreground">
                <Leaf className="w-3.5 h-3.5 text-[var(--gov-green)]" />
                Self-powered · Pole-mountable · 4-stage hybrid filtration
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}

function StatCard({ icon, value, label, color }: { icon: React.ReactNode; value: string; label: string; color: string }) {
  return (
    <div className="space-y-1">
      <div className={`flex items-center gap-1.5 ${color}`}>
        {icon}
        <span className="text-xs uppercase tracking-wider opacity-70">Live</span>
      </div>
      <div className={`text-2xl font-bold ${color}`}>{value}</div>
      <div className="text-xs text-muted-foreground leading-tight">{label}</div>
    </div>
  )
}
