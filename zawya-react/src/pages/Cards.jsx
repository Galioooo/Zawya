import { useState, useEffect, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CATEGORIES, getCategoryData } from '../data/index'
import { ItemCard } from '../components/ui/ItemCard'
import { DetailOverlay } from '../components/ui/DetailOverlay'
import { findItem } from '../data/index'

const LEVELS = [
  { key: 'all',          label: 'كل المستويات' },
  { key: 'basic',        label: 'مبتدئ' },
  { key: 'intermediate', label: 'متوسط' },
  { key: 'advanced',     label: 'متقدم' },
]

export default function Cards({ copyText }) {
  const { mode, category } = useParams()
  const navigate = useNavigate()
  const isProd = mode === 'product'

  const [level, setLevel] = useState('all')
  const [openItemId, setOpenItemId] = useState(null)

  const cats = CATEGORIES[mode] || []
  const catInfo = cats.find(c => c.id === category) || {}
  const allData = useMemo(() => getCategoryData(category), [category])

  const filtered = useMemo(() => (
    level === 'all' ? allData : allData.filter(i => i.diff === level)
  ), [allData, level])

  const openItem = openItemId ? findItem(openItemId) : null

  // GSAP animate
  useEffect(() => {
    if (typeof window.gsap === 'undefined') return
    window.gsap.fromTo('.card', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .35, ease: 'power3.out', stagger: .035, delay: .04 })
  }, [category, level])

  // Reset level when category changes
  useEffect(() => { setLevel('all') }, [category])

  return (
    <div className="page page-cards active">
      <div className="page-header">
        <div className="page-header-title">{catInfo.ar || ''}</div>
        <div className="page-header-sub">{catInfo.desc || ''}</div>

        <div className="cards-controls">
          <div className={`level-filter ${isProd ? 'level-filter--amber' : ''}`}>
            {LEVELS.map(lv => (
              <button
                key={lv.key}
                className={`level-btn ${level === lv.key ? 'active' : ''}`}
                onClick={() => setLevel(lv.key)}
              >
                {lv.label}
              </button>
            ))}
          </div>
          <div className="cards-count">{filtered.length} تقنية</div>
        </div>
      </div>

      <div className="cards-grid">
        {filtered.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            onOpen={id => setOpenItemId(id)}
            onCopy={copyText}
          />
        ))}
        {filtered.length === 0 && (
          <div className="empty-state" style={{ gridColumn: '1/-1', textAlign: 'center', padding: '3rem', color: 'var(--muted)' }}>
            لا توجد نتائج لهذا المستوى
          </div>
        )}
      </div>

      {/* Detail overlay */}
      {openItem && (
        <DetailOverlay
          item={openItem}
          mode={mode}
          onClose={() => setOpenItemId(null)}
          onCopy={copyText}
        />
      )}
    </div>
  )
}
