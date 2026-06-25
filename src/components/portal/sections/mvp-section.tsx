'use client'
import { useT } from '@/lib/useT'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { bom, bomTotal, buildTimeline } from '@/lib/data'
import { Cog, Wrench, ShieldCheck, Ruler, IndianRupee, Calendar, Package } from 'lucide-react'

export function MvpSection() {
  const { t } = useT()

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('mvpTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('mvpSub')}</p>
      </div>

      {/* Architecture overview */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Cog className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">{t('mvpArchTitle')}</h3>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <ArchBlock label="Power System" components={['2 × 100W Solar', '12V 80Ah Li Battery', '2 × Piezo Strips', 'Charge Controller']} color="border-[var(--gov-saffron)]/30 bg-[var(--gov-saffron)]/5" />
          <ArchBlock label="Filtration Stack" components={['Vortex Pre-Sep', 'ESP Module 5k m³/hr', '4 × Moss Panels', '8kg Activated Carbon']} color="border-primary/30 bg-primary/5" />
          <ArchBlock label="Smart Controls" components={['Wind Direction Sensor', 'Servo-Driven Intake', 'LED AQI Ring', '12VDC Wiring']} color="border-[var(--gov-cyan)]/30 bg-[var(--gov-cyan)]/5" />
          <ArchBlock label="Structure" components={['3m GI Tower', 'HDPE Intake Shroud', 'Anti-Corrosion Coat', 'Pole Mount Flange']} color="border-[var(--gov-green)]/30 bg-[var(--gov-green)]/5" />
        </div>
      </Card>

      {/* BOM */}
      <Card className="p-0 overflow-hidden">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-semibold">{t('mvpBomTitle')}</h3>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground uppercase tracking-wider">Total Cost</div>
            <div className="text-2xl font-bold text-primary">₹{bomTotal.toLocaleString('en-IN')}</div>
          </div>
        </div>
        <div className="overflow-x-auto max-h-[500px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 sticky top-0">
              <tr className="text-left border-b border-border">
                <th className="py-2.5 px-3 font-semibold">#</th>
                <th className="py-2.5 px-3 font-semibold">{t('mvpComponent')}</th>
                <th className="py-2.5 px-3 font-semibold text-center w-16">{t('mvpQty')}</th>
                <th className="py-2.5 px-3 font-semibold text-right w-24">{t('mvpUnitCost')}</th>
                <th className="py-2.5 px-3 font-semibold text-right w-28">{t('mvpTotal')}</th>
                <th className="py-2.5 px-3 font-semibold">Purpose</th>
                <th className="py-2.5 px-3 font-semibold">Supplier</th>
              </tr>
            </thead>
            <tbody>
              {bom.map((item, i) => (
                <tr key={i} className="border-b border-border/40 hover:bg-secondary/20">
                  <td className="py-2.5 px-3 text-xs font-mono text-muted-foreground">{i + 1}</td>
                  <td className="py-2.5 px-3 font-medium">{item.component}</td>
                  <td className="py-2.5 px-3 text-center font-mono">{item.qty}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-xs">{item.unitCost.toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 text-right font-mono text-xs font-semibold">{(item.qty * item.unitCost).toLocaleString('en-IN')}</td>
                  <td className="py-2.5 px-3 text-xs text-muted-foreground">{item.purpose}</td>
                  <td className="py-2.5 px-3 text-xs text-muted-foreground">{item.supplier}</td>
                </tr>
              ))}
              <tr className="bg-primary/5">
                <td colSpan={4} className="py-3 px-3 text-right font-semibold">Total</td>
                <td className="py-3 px-3 text-right font-mono font-bold text-primary">₹{bomTotal.toLocaleString('en-IN')}</td>
                <td colSpan={2} className="py-3 px-3 text-xs text-muted-foreground">18 components · ex-works Delhi</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Card>

      {/* Material specs + dimensions */}
      <div className="grid lg:grid-cols-2 gap-4">
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t('mvpMaterialsTitle')}</h3>
          </div>
          <div className="space-y-2 text-xs">
            <SpecRow item="Tower frame" spec="Galvanized IS 2062 steel, 2.5mm wall, powder-coated" />
            <SpecRow item="Intake shroud" spec="Recycled HDPE (post-consumer), rotational molded" />
            <SpecRow item="Solar panels" spec="100W monocrystalline, 22% efficiency, IP67 junction box" />
            <SpecRow item="Battery" spec="LiFePO4 12V 80Ah, 2000 cycle life, BMS protected" />
            <SpecRow item="ESP module" spec="12V DC, 8kV corona, 5000 m³/hr, REPLACEABLE COLLECTOR PLATES" />
            <SpecRow item="Moss panels" spec="Hyophila involuta + Barbula constricta, IARI-sourced, modular" />
            <SpecRow item="Activated carbon" spec="8kg, paddy-stubble-derived, 1000 m²/g surface area, iodine 900+" />
            <SpecRow item="Piezo strips" spec="PZT-5H ceramic, 2 × 1.2m strips at signal stop line" />
            <SpecRow item="LED ring" spec="WS2812B RGB, 60 LEDs/m, IP68, 12V" />
          </div>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-primary" />
            <h3 className="font-semibold">{t('mvpDimensionsTitle')}</h3>
          </div>
          <div className="space-y-3">
            <DimRow label="Total height" value="3.0 m" />
            <DimRow label="Base footprint" value="0.6 m × 0.6 m" />
            <DimRow label="Intake height" value="1.5 m (centered in vehicle exhaust plume)" />
            <DimRow label="Total weight" value="65 kg (with carbon + water)" />
            <DimRow label="Mount type" value="Clamp-flange on existing traffic signal pole" />
            <DimRow label="Foundation" value="None required" />
            <DimRow label="Operating temp" value="-5°C to +55°C" />
            <DimRow label="Wind rating" value="120 km/h" />
            <DimRow label="Service interval" value="30 days (moss inspection, carbon recharge)" />
          </div>
        </Card>
      </div>

      {/* Manufacturing + Assembly + Safety */}
      <div className="grid lg:grid-cols-3 gap-4">
        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Cog className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-sm">{t('mvpMfgTitle')}</h3>
          </div>
          <ol className="space-y-2 text-xs text-muted-foreground list-decimal pl-4">
            <li>Cut + weld GI steel tower sections (3 segments)</li>
            <li>Drill mounting holes for ESP, solar canopy, moss panels</li>
            <li>Rotational-mold HDPE intake shroud (subcontracted)</li>
            <li>Assemble ESP module with 8kV corona wire</li>
            <li>Mount moss panels with drip irrigation lines</li>
            <li>Pyrolyze paddy stubble → activate with steam → pelletize carbon</li>
            <li>Pack 8kg carbon into filter cartridge</li>
            <li>Wire solar + battery + charge controller + LED ring</li>
            <li>Anti-corrosion powder coat entire assembly</li>
            <li>4-hour bench test (ESP ionization, water flow, solar charge)</li>
          </ol>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <Wrench className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-sm">{t('mvpAssemblyTitle')}</h3>
          </div>
          <ol className="space-y-2 text-xs text-muted-foreground list-decimal pl-4">
            <li>Transport unit (65kg) via pickup truck to site</li>
            <li>Lift tower using 2-person manual hoist</li>
            <li>Clamp flange around existing signal pole at 0.3m height</li>
            <li>Tighten 4 × M16 bolts (torque 80 Nm)</li>
            <li>Connect piezo strips at signal stop line (10-min install)</li>
            <li>Activate water mister and verify flow</li>
            <li>Calibrate wind direction sensor (auto-orient intake)</li>
            <li>Test LED AQI ring communication</li>
            <li>4-hour field test (inlet/outlet PM2.5 measurement)</li>
            <li>Generate commissioning report + photo documentation</li>
          </ol>
        </Card>

        <Card className="p-5 space-y-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[var(--gov-green)]" />
            <h3 className="font-semibold text-sm">{t('mvpSafetyTitle')}</h3>
          </div>
          <ul className="space-y-2 text-xs text-muted-foreground list-disc pl-4">
            <li>ESP operates at safe 12V DC input; 8kV corona enclosed in interlocked housing (auto-cuts on access)</li>
            <li>All high-voltage components IP67 rated for monsoon</li>
            <li>Battery LiFePO4 (no thermal runaway risk; BMS-protected)</li>
            <li>Solar canopy tilts away from pedestrians; no falling-object risk</li>
            <li>Wind rating 120 km/h (survives Delhi thunderstorms)</li>
            <li>Water reservoir sealed; no mosquito breeding (weekly mist cycle)</li>
            <li>Moss species native to Delhi (no invasive risk)</li>
            <li>Activated carbon food-grade; safe for citizen contact</li>
            <li>LED ring dimmed at night (no driver distraction)</li>
            <li>Mount height 0.3m prevents vehicle collision damage</li>
          </ul>
        </Card>
      </div>

      {/* Build timeline */}
      <Card className="p-0 overflow-hidden">
        <div className="p-5 border-b border-border flex items-center gap-2">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">{t('mvpTimelineTitle')}</h3>
        </div>
        <div className="divide-y divide-border">
          {buildTimeline.map((day) => (
            <div key={day.day} className="p-5 grid sm:grid-cols-[80px_1fr] gap-4 hover:bg-secondary/20">
              <div className="flex flex-col items-center justify-center bg-primary text-primary-foreground rounded-lg p-3">
                <div className="text-xs uppercase tracking-wider opacity-80">{t('mvpDay')}</div>
                <div className="text-3xl font-bold">{day.day}</div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-semibold">{day.title}</h4>
                  <Badge variant="outline" className="text-xs">{day.duration}</Badge>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">{day.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

function ArchBlock({ label, components, color }: { label: string; components: string[]; color: string }) {
  return (
    <div className={`rounded-lg border-2 p-3 ${color}`}>
      <div className="text-xs uppercase tracking-wider font-semibold text-foreground mb-2">{label}</div>
      <ul className="space-y-1 text-xs text-muted-foreground">
        {components.map((c) => <li key={c} className="flex items-start gap-1"><span className="text-primary">•</span> {c}</li>)}
      </ul>
    </div>
  )
}

function SpecRow({ item, spec }: { item: string; spec: string }) {
  return (
    <div className="grid grid-cols-3 gap-2 py-1.5 border-b border-border/40">
      <div className="font-medium text-foreground">{item}</div>
      <div className="col-span-2 text-muted-foreground">{spec}</div>
    </div>
  )
}

function DimRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-baseline py-1.5 border-b border-border/40">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-mono font-semibold">{value}</span>
    </div>
  )
}
