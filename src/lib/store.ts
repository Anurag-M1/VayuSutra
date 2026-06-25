'use client'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Lang } from './i18n'

export type SectionId =
  | 'overview'
  | 'innovation'
  | 'ideas'
  | 'topTen'
  | 'simulation'
  | 'costBenefit'
  | 'deployMap'
  | 'mvp'
  | 'patent'
  | 'proposal'

interface PlacedTower {
  id: string
  x: number  // percentage 0-100
  y: number  // percentage 0-100
  zone: string
}

interface PortalState {
  lang: Lang
  activeSection: SectionId
  cabinetMode: boolean
  placedTowers: PlacedTower[]
  selectedIdeaId: number | null
  cbUnits: number
  cbYears: number

  setLang: (l: Lang) => void
  toggleLang: () => void
  setSection: (s: SectionId) => void
  setCabinetMode: (v: boolean) => void
  addTower: (t: PlacedTower) => void
  removeTower: (id: string) => void
  clearTowers: () => void
  setSelectedIdea: (id: number | null) => void
  setCbUnits: (n: number) => void
  setCbYears: (n: number) => void
}

export const usePortal = create<PortalState>()(
  persist(
    (set) => ({
      lang: 'en',
      activeSection: 'overview',
      cabinetMode: false,
      placedTowers: [],
      selectedIdeaId: null,
      cbUnits: 50,
      cbYears: 5,

      setLang: (l) => set({ lang: l }),
      toggleLang: () => set((s) => ({ lang: s.lang === 'en' ? 'hi' : 'en' })),
      setSection: (s) => set({ activeSection: s, cabinetMode: false }),
      setCabinetMode: (v) => set({ cabinetMode: v }),
      addTower: (t) => set((s) => ({ placedTowers: [...s.placedTowers, t] })),
      removeTower: (id) => set((s) => ({ placedTowers: s.placedTowers.filter((t) => t.id !== id) })),
      clearTowers: () => set({ placedTowers: [] }),
      setSelectedIdea: (id) => set({ selectedIdeaId: id }),
      setCbUnits: (n) => set({ cbUnits: n }),
      setCbYears: (n) => set({ cbYears: n }),
    }),
    {
      name: 'vayusutra-portal',
      partialize: (s) => ({ lang: s.lang, activeSection: s.activeSection }),
    }
  )
)
