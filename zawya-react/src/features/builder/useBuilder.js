import { useState, useMemo, useCallback } from 'react'

/**
 * useBuilder — encapsulates all prompt builder state and logic.
 * Mirrors the original _wireBuilder / _updatePrompt / _updateSuggestions functions.
 *
 * @param {Array}  tabs  — B_TABS or PB_TABS
 * @param {Object} data  — BDATA or PB_DATA (key → chip array)
 */
export function useBuilder(tabs, data) {
  // selections: { [tabKey]: chipIndex | null }
  const initialSel = useMemo(() => {
    const s = {}
    tabs.forEach(t => { s[t.key] = null })
    return s
  }, [tabs])

  const [selections, setSelections] = useState(initialSel)
  const [activeTab, setActiveTab] = useState(tabs[0]?.key ?? '')

  // ── Prompt assembly ──
  const prompt = useMemo(() => {
    const parts = []
    tabs.forEach(t => {
      if (selections[t.key] !== null && data[t.key]?.[selections[t.key]]) {
        parts.push(data[t.key][selections[t.key]].p)
      }
    })
    return parts.join(', ')
  }, [selections, tabs, data])

  // ── Smart suggestions ──
  const suggestions = useMemo(() => {
    const activeTags = new Set()
    tabs.forEach(t => {
      if (selections[t.key] !== null && data[t.key]?.[selections[t.key]]) {
        ;(data[t.key][selections[t.key]].tags || []).forEach(tag => activeTags.add(tag))
      }
    })

    if (!activeTags.size) return []

    const seen = new Set()
    const found = []

    tabs.forEach(t => {
      if (selections[t.key] !== null || !data[t.key]) return
      data[t.key].forEach((item, idx) => {
        const shared = (item.tags || []).filter(tag => activeTags.has(tag))
        if (shared.length && !seen.has(`${t.key}-${idx}`)) {
          seen.add(`${t.key}-${idx}`)
          found.push({ key: t.key, idx, item, score: shared.length })
        }
      })
    })

    return found.sort((a, b) => b.score - a.score).slice(0, 4)
  }, [selections, tabs, data])

  // ── Tab dots (which tabs have a selection) ──
  const tabDots = useMemo(() => {
    const dots = {}
    tabs.forEach(t => { dots[t.key] = selections[t.key] !== null })
    return dots
  }, [selections, tabs])

  // ── Actions ──
  const toggleChip = useCallback((tabKey, idx) => {
    setSelections(prev => ({
      ...prev,
      [tabKey]: prev[tabKey] === idx ? null : idx,
    }))
  }, [])

  const selectTab = useCallback((key) => {
    setActiveTab(key)
  }, [])

  // Click a suggestion: switch to its tab and select it
  const selectSuggestion = useCallback((key, idx) => {
    setActiveTab(key)
    setSelections(prev => ({ ...prev, [key]: idx }))
  }, [])

  const reset = useCallback(() => {
    const cleared = {}
    tabs.forEach(t => { cleared[t.key] = null })
    setSelections(cleared)
    setActiveTab(tabs[0]?.key ?? '')
  }, [tabs])

  return {
    selections,
    activeTab,
    prompt,
    suggestions,
    tabDots,
    toggleChip,
    selectTab,
    selectSuggestion,
    reset,
  }
}
