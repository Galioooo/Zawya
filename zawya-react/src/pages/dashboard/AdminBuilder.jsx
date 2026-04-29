import { useState, useMemo } from 'react'
import { useLibrary } from '../../features/library/useLibrary'

const CAT_OPTIONS = [
  '', 'camera-work', 'composition', 'lighting', 'editing',
  'storytelling', 'genres', 'vfx', 'camera-angles',
  'angles', 'styles', 'product-lighting', 'advanced', 'post', 'lenses'
]

export default function AdminBuilder() {
  const { items, loading } = useLibrary()
  const [catFilter, setCatFilter] = useState('')
  const [selected, setSelected] = useState([])

  const filtered = useMemo(() => (
    catFilter ? items.filter(i => i.category === catFilter) : items
  ), [items, catFilter])

  const prompt = useMemo(() =>
    selected.map(s => s.prompt_part).filter(Boolean).join(', ')
  , [selected])

  function toggleChip(item) {
    setSelected(prev =>
      prev.some(s => s.id === item.id)
        ? prev.filter(s => s.id !== item.id)
        : [...prev, item]
    )
  }

  function copyPrompt() {
    if (!prompt) return
    navigator.clipboard.writeText(prompt).then(() => alert('تم نسخ الـ Prompt ✓'))
  }

  return (
    <div className="view active" id="view-builder">
      <div className="admin-header">
        <div className="view-title">Prompt Builder</div>
        <span style={{ fontSize: '0.85rem', color: 'var(--admin-muted, #888)' }}>{selected.length} عنصر محدد</span>
      </div>

      <div className="library-controls">
        <select className="admin-select" value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          {CAT_OPTIONS.map(c => <option key={c} value={c}>{c || 'كل التصنيفات'}</option>)}
        </select>
        <button className="btn-admin-ghost" onClick={() => setSelected([])}>مسح الكل</button>
      </div>

      {loading && <div className="admin-loading">جاري التحميل...</div>}

      <div className="builder-chips-grid" id="builderChips" style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', margin: '1rem 0' }}>
        {filtered.map(item => (
          <button
            key={item.id}
            className={`builder-chip ${selected.some(s => s.id === item.id) ? 'selected' : ''}`}
            onClick={() => toggleChip(item)}
          >
            <span className="bc-en">{item.title}</span>
            <span className="bc-ar">{item.name_ar || ''}</span>
          </button>
        ))}
        {!loading && filtered.length === 0 && (
          <div className="empty-state">لا توجد عناصر</div>
        )}
      </div>

      {/* Output */}
      <div className="builder-output-wrap" style={{ marginTop: '1rem', background: 'var(--admin-surface, #111)', borderRadius: 10, padding: '1rem' }}>
        <div className="builder-output-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '0.08em', color: 'var(--admin-muted, #888)' }}>PROMPT OUTPUT</span>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button className="btn-admin-ghost" onClick={() => setSelected([])}>مسح ↺</button>
            <button className="btn-admin-primary" onClick={copyPrompt} disabled={!prompt}>نسخ</button>
          </div>
        </div>
        <div id="builderOutput" dir="ltr" style={{ fontFamily: 'monospace', fontSize: '0.85rem', color: prompt ? 'var(--admin-text, #eee)' : 'var(--admin-muted, #888)', minHeight: 60, lineHeight: 1.6 }}>
          {prompt || <span>اختر عناصر من الأعلى…</span>}
        </div>
      </div>
    </div>
  )
}
