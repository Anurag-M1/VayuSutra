'use client'
import { useT } from '@/lib/useT'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ideas, computeTotalScore, topTenWeights } from '@/lib/data'
import { Trophy, TrendingUp, ChevronRight } from 'lucide-react'
import { usePortal } from '@/lib/store'

export function TopTenSection() {
  const { t } = useT()
  const { setSection } = usePortal()

  const scored = ideas
    .map((idea) => ({ idea, score: computeTotalScore(idea) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 10)

  const winner = scored[0]
  const maxScore = scored[0].score
  const minScore = scored[scored.length - 1].score

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="space-y-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">{t('topTenTitle')}</h2>
        <p className="text-sm text-muted-foreground">{t('topTenSub')}</p>
      </div>

      {/* Weight legend */}
      <Card className="p-4">
        <div className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-2">Weighting Matrix</div>
        <div className="flex flex-wrap gap-2">
          {Object.entries(topTenWeights).map(([k, v]) => (
            <Badge key={k} variant="outline" className="text-xs capitalize">
              {k.replace(/([A-Z])/g, ' $1').trim()} · {(v * 100).toFixed(0)}%
            </Badge>
          ))}
        </div>
      </Card>

      {/* Winner callout */}
      <Card className="p-6 bg-gradient-to-br from-[var(--gov-saffron)]/10 via-card to-card border-2 border-[var(--gov-saffron)]/30">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0 w-14 h-14 rounded-full bg-[var(--gov-saffron)] text-white flex items-center justify-center">
            <Trophy className="w-7 h-7" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <Badge className="bg-[var(--gov-saffron)] text-white hover:bg-[var(--gov-saffron)]">Winner</Badge>
              <span className="text-xs text-muted-foreground">Score: <span className="font-bold text-foreground">{winner.score.toFixed(2)} / 10</span></span>
            </div>
            <h3 className="text-xl font-bold">{winner.idea.name}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t('winnerDesc')}</p>
            <button
              onClick={() => setSection('innovation')}
              className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
            >
              View full innovation details <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Card>

      {/* Top 10 ranking table */}
      <Card className="p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50">
              <tr className="text-left border-b border-border">
                <th className="py-3 px-3 font-semibold text-center w-12">{t('rankHeader')}</th>
                <th className="py-3 px-3 font-semibold">{t('ideaHeader')}</th>
                <th className="py-3 px-3 font-semibold text-center">Cat.</th>
                <th className="py-3 px-3 font-semibold text-center">Pollution ↓</th>
                <th className="py-3 px-3 font-semibold text-right">Cost (₹)</th>
                <th className="py-3 px-3 font-semibold text-center w-32">Score</th>
              </tr>
            </thead>
            <tbody>
              {scored.map(({ idea, score }, idx) => {
                const rank = idx + 1
                const isWinner = rank === 1
                const pct = ((score - minScore) / (maxScore - minScore)) * 100
                return (
                  <tr key={idea.id} className={`border-b border-border/40 hover:bg-secondary/30 ${isWinner ? 'bg-[var(--gov-saffron)]/5' : ''}`}>
                    <td className="py-3 px-3 text-center">
                      <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-bold ${
                        rank === 1 ? 'bg-[var(--gov-saffron)] text-white' :
                        rank === 2 ? 'bg-slate-400 text-white' :
                        rank === 3 ? 'bg-amber-700 text-white' :
                        'bg-secondary text-muted-foreground'
                      }`}>
                        {rank}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-medium">{idea.name}</div>
                      <div className="text-xs text-muted-foreground mt-0.5">{idea.problem}</div>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <Badge variant="outline" className="text-[10px] capitalize">{idea.category}</Badge>
                    </td>
                    <td className="py-3 px-3 text-center">
                      <span className="font-mono text-xs font-semibold text-[var(--gov-green)]">{idea.pollutionReduction}%</span>
                    </td>
                    <td className="py-3 px-3 text-right font-mono text-xs">
                      {idea.cost.toLocaleString('en-IN')}
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${isWinner ? 'bg-[var(--gov-saffron)]' : 'bg-primary'}`}
                            style={{ width: `${Math.max(pct, 10)}%` }}
                          />
                        </div>
                        <span className="text-xs font-mono font-semibold w-10 text-right">{score.toFixed(2)}</span>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
