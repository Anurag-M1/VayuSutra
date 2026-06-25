'use client'
import { useT } from '@/lib/useT'
import { usePortal } from '@/lib/store'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { deploymentZones } from '@/lib/data'
import { Trash2, MapPin, Plus, Wind, IndianRupee, Heart, Activity } from 'lucide-react'
import { useState } from 'react'

export function SimulationSection() {
  const { t } = useT()
  const { placedTowers, addTower, removeTower, clearTowers } = usePortal()
  const [selectedZone, setSelectedZone] = useState(deploymentZones[0].id)

  // Convert lat/lng (approx Delhi bounds) to map % coordinates
  function latLngToXY(lat: number, lng: number) {
    // Delhi bounds approx: lat 28.40-28.90, lng 76.85-77.35
    const x = ((lng - 76.85) / (77.35 - 76.85)) * 100
    const y = ((28.90 - lat) / (28.90 - 28.40)) * 100
    return { x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) }
  }

  function handleMapClick(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    const zone = deploymentZones.find((z) => z.id === selectedZone)
    if (!zone) return
    addTower({
      id: `tw-${Date.now()}`,
      x,
      y,
      zone: zone.name,
    })
  }

  const totalCost = placedTowers.length * 85000
  const pmReduced = placedTowers.length * 2.3 // kg/day per unit
  const livesSaved = (placedTowers.length / 1000) * 86 // per year
  const costPerLife = livesSaved > 0 ? totalCost / livesSaved / 100000 : 0 // ₹ lakh

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('simTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('simSub')}</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Map */}
        <div className="lg:col-span-2 space-y-4">
          <Card className="p-1 overflow-hidden">
            <div
              onClick={handleMapClick}
              className="relative w-full h-[500px] bg-gradient-to-br from-emerald-50 via-blue-50 to-amber-50 cursor-crosshair rounded-lg overflow-hidden border-2 border-dashed border-primary/30"
              style={{
                backgroundImage: `
                  radial-gradient(circle at 50% 50%, rgba(26,40,71,0.04) 0%, transparent 50%),
                  linear-gradient(135deg, rgba(0,160,210,0.08) 0%, transparent 50%),
                  linear-gradient(45deg, rgba(255,153,51,0.05) 0%, transparent 50%)
                `,
              }}
            >
              {/* Delhi NCR boundary (simplified) */}
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <path
                  d="M 15 25 Q 25 15, 45 18 Q 65 12, 80 22 Q 92 35, 88 55 Q 85 75, 70 82 Q 50 90, 30 80 Q 12 70, 15 50 Z"
                  fill="rgba(26, 40, 71, 0.05)"
                  stroke="rgba(26, 40, 71, 0.3)"
                  strokeWidth="0.4"
                  strokeDasharray="2 1"
                />
                {/* Yamuna river */}
                <path
                  d="M 60 15 Q 62 35, 58 55 Q 56 75, 62 90"
                  fill="none"
                  stroke="rgba(0, 160, 210, 0.4)"
                  strokeWidth="1.2"
                />
                <text x="62" y="50" fontSize="2.5" fill="#00a0d2" opacity="0.6">Yamuna</text>
              </svg>

              {/* Hotspots */}
              {deploymentZones.map((zone) => {
                const { x, y } = latLngToXY(zone.lat, zone.lng)
                const isCritical = zone.priority === 'critical'
                const isHigh = zone.priority === 'high'
                return (
                  <div
                    key={zone.id}
                    className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    <div className={`w-3 h-3 rounded-full ${
                      isCritical ? 'bg-red-500' : isHigh ? 'bg-orange-500' : 'bg-amber-400'
                    } ring-2 ring-white shadow-md`} />
                    <div className="text-[9px] font-medium mt-0.5 text-foreground whitespace-nowrap">{zone.name}</div>
                  </div>
                )
              })}

              {/* Placed towers */}
              {placedTowers.map((tower) => (
                <div
                  key={tower.id}
                  onClick={(e) => { e.stopPropagation(); removeTower(tower.id) }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group cursor-pointer"
                  style={{ left: `${tower.x}%`, top: `${tower.y}%` }}
                  title="Click to remove"
                >
                  <div className="relative">
                    <div className="w-5 h-5 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg ring-2 ring-white">
                      <Wind className="w-3 h-3" />
                    </div>
                    <div className="absolute -inset-2 rounded-full border-2 border-primary/30 animate-ping" />
                  </div>
                </div>
              ))}

              {/* Empty state */}
              {placedTowers.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="bg-card/90 backdrop-blur px-4 py-3 rounded-lg border border-primary/30 text-center max-w-xs">
                    <Plus className="w-5 h-5 mx-auto mb-1 text-primary" />
                    <div className="text-xs font-medium">{t('simInstructions')}</div>
                  </div>
                </div>
              )}
            </div>
          </Card>

          {/* Controls */}
          <Card className="p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[200px]">
                <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-1.5">
                  {t('simZoneSelect')}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {deploymentZones.slice(0, 8).map((zone) => (
                    <button
                      key={zone.id}
                      onClick={() => setSelectedZone(zone.id)}
                      className={`px-2.5 py-1 text-xs rounded border transition-colors ${
                        selectedZone === zone.id
                          ? 'bg-primary text-primary-foreground border-primary'
                          : 'bg-card text-muted-foreground border-border hover:border-primary/30'
                      }`}
                    >
                      {zone.name}
                    </button>
                  ))}
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={clearTowers} disabled={placedTowers.length === 0} className="gap-1.5">
                <Trash2 className="w-3.5 h-3.5" /> {t('simClearAll')}
              </Button>
            </div>
          </Card>
        </div>

        {/* Stats sidebar */}
        <div className="space-y-4">
          <Card className="p-5 space-y-4">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Live Impact</h3>

            <SimStat
              icon={<MapPin className="w-4 h-4" />}
              value={placedTowers.length.toString()}
              label={t('simPlaced')}
              color="text-primary"
              big
            />

            <SimStat
              icon={<Wind className="w-4 h-4" />}
              value={`${pmReduced.toFixed(1)} kg/day`}
              label={t('simPMReduced')}
              color="text-[var(--gov-saffron)]"
            />

            <SimStat
              icon={<IndianRupee className="w-4 h-4" />}
              value={`₹${(totalCost / 100000).toFixed(2)} L`}
              label={t('simCostTotal')}
              color="text-[var(--gov-green)]"
            />

            <SimStat
              icon={<Heart className="w-4 h-4" />}
              value={livesSaved > 0 ? livesSaved.toFixed(2) : '0'}
              label={t('simLivesSaved')}
              color="text-red-600"
            />

            <SimStat
              icon={<Activity className="w-4 h-4" />}
              value={livesSaved > 0 ? `₹${costPerLife.toFixed(1)} L` : '—'}
              label={t('simCostPerLife')}
              color="text-[var(--gov-cyan)]"
            />
          </Card>

          <Card className="p-5 space-y-3">
            <h3 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Legend</h3>
            <div className="space-y-2 text-xs">
              <LegendItem color="bg-red-500" label="Critical hotspot (AQI > 400)" />
              <LegendItem color="bg-orange-500" label="High priority (AQI 350-400)" />
              <LegendItem color="bg-amber-400" label="Medium priority (AQI 290-350)" />
              <LegendItem color="bg-primary" label="VayuSutra tower (200m radius)" icon="tower" />
            </div>
            <div className="pt-2 border-t border-border text-xs text-muted-foreground">
              Each tower serves a 200m radius zone. Click a placed tower to remove it.
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

function SimStat({ icon, value, label, color, big = false }: { icon: React.ReactNode; value: string; label: string; color: string; big?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`${color} flex-shrink-0`}>{icon}</div>
      <div className="flex-1 min-w-0">
        <div className={`${big ? 'text-3xl' : 'text-xl'} font-bold ${color}`}>{value}</div>
        <div className="text-xs text-muted-foreground">{label}</div>
      </div>
    </div>
  )
}

function LegendItem({ color, label, icon }: { color: string; label: string; icon?: string }) {
  return (
    <div className="flex items-center gap-2">
      {icon === 'tower' ? (
        <div className="w-3 h-3 rounded-full bg-primary ring-1 ring-white" />
      ) : (
        <div className={`w-3 h-3 rounded-full ${color} ring-1 ring-white`} />
      )}
      <span>{label}</span>
    </div>
  )
}
