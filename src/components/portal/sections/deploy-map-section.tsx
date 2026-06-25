'use client'
import { useT } from '@/lib/useT'
import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { deploymentZones } from '@/lib/data'
import { MapPin, Layers, Building2, Car, AlertTriangle } from 'lucide-react'

export function DeployMapSection() {
  const { t } = useT()
  const [layers, setLayers] = useState({
    aqi: true,
    traffic: true,
    pilot: true,
    deploy: false,
  })
  const [selectedZone, setSelectedZone] = useState(deploymentZones[0])

  function latLngToXY(lat: number, lng: number) {
    const x = ((lng - 76.85) / (77.35 - 76.85)) * 100
    const y = ((28.90 - lat) / (28.90 - 28.40)) * 100
    return { x: Math.max(2, Math.min(98, x)), y: Math.max(2, Math.min(98, y)) }
  }

  const totalUnits = deploymentZones.reduce((s, z) => s + z.units, 0)

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('dmTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('dmSub')}</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Layer controls */}
        <Card className="p-4 space-y-3 lg:col-span-1 h-fit">
          <div className="flex items-center gap-2 text-sm font-semibold">
            <Layers className="w-4 h-4 text-primary" />
            Map Layers
          </div>
          <div className="space-y-2">
            <LayerToggle
              active={layers.aqi}
              onClick={() => setLayers((l) => ({ ...l, aqi: !l.aqi }))}
              icon={<AlertTriangle className="w-3.5 h-3.5" />}
              label={t('dmLayerAqi')}
              color="bg-red-500"
            />
            <LayerToggle
              active={layers.traffic}
              onClick={() => setLayers((l) => ({ ...l, traffic: !l.traffic }))}
              icon={<Car className="w-3.5 h-3.5" />}
              label={t('dmLayerTraffic')}
              color="bg-amber-500"
            />
            <LayerToggle
              active={layers.pilot}
              onClick={() => setLayers((l) => ({ ...l, pilot: !l.pilot }))}
              icon={<MapPin className="w-3.5 h-3.5" />}
              label={t('dmLayerPilot')}
              color="bg-primary"
            />
            <LayerToggle
              active={layers.deploy}
              onClick={() => setLayers((l) => ({ ...l, deploy: !l.deploy }))}
              icon={<Building2 className="w-3.5 h-3.5" />}
              label={t('dmLayerDeploy')}
              color="bg-[var(--gov-green)]"
            />
          </div>

          <div className="pt-3 border-t border-border space-y-2">
            <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t('dmLegend')}</div>
            <div className="space-y-1.5 text-xs">
              <LegendDot color="bg-red-500" label={t('dmPriorityHigh')} />
              <LegendDot color="bg-orange-500" label={t('dmPriorityMed')} />
              <LegendDot color="bg-amber-400" label={t('dmPriorityLow')} />
            </div>
          </div>

          <div className="pt-3 border-t border-border space-y-2">
            <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">Pilot Summary</div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div>
                <div className="text-xl font-bold text-primary">{deploymentZones.length}</div>
                <div className="text-[10px] text-muted-foreground uppercase">Hotspots</div>
              </div>
              <div>
                <div className="text-xl font-bold text-primary">{totalUnits}</div>
                <div className="text-[10px] text-muted-foreground uppercase">Units</div>
              </div>
            </div>
          </div>
        </Card>

        {/* Map */}
        <div className="lg:col-span-2">
          <Card className="p-1 overflow-hidden">
            <div className="relative w-full h-[560px] bg-gradient-to-br from-emerald-50 via-blue-50 to-amber-50 rounded-lg overflow-hidden">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
                <path
                  d="M 15 25 Q 25 15, 45 18 Q 65 12, 80 22 Q 92 35, 88 55 Q 85 75, 70 82 Q 50 90, 30 80 Q 12 70, 15 50 Z"
                  fill="rgba(26, 40, 71, 0.05)"
                  stroke="rgba(26, 40, 71, 0.3)"
                  strokeWidth="0.4"
                />
                <path d="M 60 15 Q 62 35, 58 55 Q 56 75, 62 90" fill="none" stroke="rgba(0, 160, 210, 0.4)" strokeWidth="1.2" />
                {layers.traffic && (
                  <>
                    <path d="M 20 50 Q 50 48, 80 52" fill="none" stroke="rgba(245, 158, 11, 0.6)" strokeWidth="0.8" strokeDasharray="1 0.5" />
                    <path d="M 50 20 Q 48 50, 52 80" fill="none" stroke="rgba(245, 158, 11, 0.6)" strokeWidth="0.8" strokeDasharray="1 0.5" />
                    <path d="M 30 30 Q 60 50, 75 70" fill="none" stroke="rgba(245, 158, 11, 0.4)" strokeWidth="0.5" strokeDasharray="1 0.5" />
                  </>
                )}
              </svg>

              {deploymentZones.map((zone) => {
                const { x, y } = latLngToXY(zone.lat, zone.lng)
                const isCritical = zone.priority === 'critical'
                const isHigh = zone.priority === 'high'
                return (
                  <button
                    key={zone.id}
                    onClick={() => setSelectedZone(zone)}
                    className="absolute -translate-x-1/2 -translate-y-1/2 group"
                    style={{ left: `${x}%`, top: `${y}%` }}
                  >
                    {/* Pilot zone radius */}
                    {layers.pilot && (
                      <div className="absolute -inset-4 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2">
                        <div className="w-16 h-16 rounded-full border-2 border-primary/40 bg-primary/10" />
                      </div>
                    )}
                    {/* AQI marker */}
                    {layers.aqi && (
                      <div className="relative">
                        <div className={`w-4 h-4 rounded-full ${
                          isCritical ? 'bg-red-500' : isHigh ? 'bg-orange-500' : 'bg-amber-400'
                        } ring-2 ring-white shadow-md group-hover:scale-125 transition-transform`} />
                        <div className="absolute top-5 left-1/2 -translate-x-1/2 text-[10px] font-bold whitespace-nowrap bg-card/90 px-1.5 py-0.5 rounded border border-border">
                          {zone.aqi}
                        </div>
                      </div>
                    )}
                    {/* Deployment marker */}
                    {layers.deploy && (
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[var(--gov-green)] text-white text-[9px] px-1.5 py-0.5 rounded font-semibold whitespace-nowrap">
                        {zone.units}u
                      </div>
                    )}
                  </button>
                )
              })}

              {/* Selected zone label */}
              <div className="absolute top-3 left-3 right-3 bg-card/90 backdrop-blur border border-border rounded-lg px-3 py-2 flex items-center justify-between">
                <div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider">{selectedZone.ward} Ward</div>
                  <div className="font-semibold text-sm">{selectedZone.name}</div>
                </div>
                <Badge variant="outline" className="text-xs">AQI {selectedZone.aqi}</Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Ward info */}
        <Card className="p-5 space-y-4 lg:col-span-1 h-fit">
          <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{t('dmWardInfo')}</div>
          <div className="space-y-3">
            <div>
              <div className="text-xs text-muted-foreground">Hotspot</div>
              <div className="font-semibold">{selectedZone.name}</div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Ward</div>
              <div className="font-semibold">{selectedZone.ward}</div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="text-xs text-muted-foreground">AQI</div>
                <div className="font-bold text-red-600">{selectedZone.aqi}</div>
              </div>
              <div>
                <div className="text-xs text-muted-foreground">Traffic</div>
                <div className="font-semibold capitalize">{(selectedZone as any).traffic || 'high'}</div>
              </div>
            </div>
            <div>
              <div className="text-xs text-muted-foreground">Priority</div>
              <Badge variant="outline" className={`text-xs capitalize ${
                selectedZone.priority === 'critical' ? 'border-red-500 text-red-700' :
                selectedZone.priority === 'high' ? 'border-orange-500 text-orange-700' : ''
              }`}>
                {selectedZone.priority}
              </Badge>
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Recommended Units</div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-primary">{selectedZone.units}</span>
                <span className="text-xs text-muted-foreground">VayuSutra towers</span>
              </div>
            </div>
            <div className="pt-3 border-t border-border space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Capex</span>
                <span className="font-mono font-semibold">₹{((selectedZone.units * 85000) / 100000).toFixed(1)} L</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Daily PM removed</span>
                <span className="font-mono font-semibold">{(selectedZone.units * 2.3).toFixed(1)} kg</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lives saved/yr</span>
                <span className="font-mono font-semibold text-[var(--gov-green)]">{((selectedZone.units / 1000) * 86).toFixed(2)}</span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

function LayerToggle({ active, onClick, icon, label, color }: { active: boolean; onClick: () => void; icon: React.ReactNode; label: string; color: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded text-xs font-medium border transition-colors ${
        active ? 'bg-card border-border text-foreground' : 'bg-secondary/50 border-transparent text-muted-foreground'
      }`}
    >
      <span className={`w-2 h-2 rounded-full ${active ? color : 'bg-muted-foreground/30'}`} />
      {icon}
      <span className="flex-1 text-left">{label}</span>
    </button>
  )
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className={`w-2.5 h-2.5 rounded-full ${color} ring-1 ring-white`} />
      <span>{label}</span>
    </div>
  )
}
