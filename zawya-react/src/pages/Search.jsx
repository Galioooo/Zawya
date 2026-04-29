import { useEffect, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { allItems } from '../data/index'
import { ItemCard } from '../components/ui/ItemCard'
import { DetailOverlay } from '../components/ui/DetailOverlay'
import { findItem } from '../data/index'
import { useState } from 'react'
import { productPhotoData } from '../data/productPhoto'

export default function Search({ copyText }) {
  const [searchParams] = useSearchParams()
  const q = searchParams.get('q') || ''
  const [openItemId, setOpenItemId] = useState(null)

  const results = useMemo(() => {
    if (!q.trim()) return []
    const lower = q.toLowerCase()
    return allItems().filter(item =>
      item.nameEn?.toLowerCase().includes(lower) ||
      item.nameAr?.includes(q) ||
      item.desc?.includes(q) ||
      item.prompt?.toLowerCase().includes(lower)
    )
  }, [q])

  const openItem = openItemId ? findItem(openItemId) : null

  // Determine mode for detail overlay
  const openItemMode = openItem
    ? productPhotoData.some(p => p.id === openItem.id) ? 'product' : 'cinematic'
    : null

  useEffect(() => {
    if (typeof window.gsap === 'undefined') return
    window.gsap.fromTo('.card', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: .35, ease: 'power3.out', stagger: .035, delay: .04 })
  }, [q])

  return (
    <div className="page page-search active">
      <div className="page-header">
        <div className="page-header-title">نتائج البحث عن: <span style={{ color: 'var(--accent)' }}>{q}</span></div>
        <div className="page-header-sub">{results.length} نتيجة</div>
      </div>

      <div className="cards-grid">
        {results.map(item => (
          <ItemCard
            key={item.id}
            item={item}
            showMode
            onOpen={id => setOpenItemId(id)}
            onCopy={copyText}
          />
        ))}
        {results.length === 0 && q && (
          <div style={{ gridColumn: '1/-1', textAlign: 'center', padding: '4rem', color: 'var(--muted)' }}>
            <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>لا توجد نتائج</p>
            <p style={{ fontSize: '0.85rem' }}>جرب كلمة مختلفة</p>
          </div>
        )}
      </div>

      {openItem && (
        <DetailOverlay
          item={openItem}
          mode={openItemMode}
          onClose={() => setOpenItemId(null)}
          onCopy={copyText}
        />
      )}
    </div>
  )
}
