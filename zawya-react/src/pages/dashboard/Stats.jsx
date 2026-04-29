import { useMemo } from 'react'
import { useLibrary } from '../../features/library/useLibrary'

const CAT_LABEL = {
  'camera-work': 'Camera Work', 'composition': 'Composition', 'lighting': 'Lighting',
  'editing': 'Editing', 'storytelling': 'Storytelling', 'genres': 'Genres', 'vfx': 'VFX',
  'camera-angles': 'Camera Angles', 'angles': 'Product Angles', 'styles': 'Styles',
  'product-lighting': 'Product Lighting', 'advanced': 'Advanced', 'post': 'Post Production',
  'lenses': 'Lenses',
}

export default function Stats() {
  const { items, loading } = useLibrary()

  const stats = useMemo(() => {
    const total = items.length
    const cinematic = items.filter(i => ['camera-work','composition','lighting','editing','storytelling','genres','vfx','camera-angles'].includes(i.category)).length
    const product   = items.filter(i => ['angles','styles','product-lighting','advanced','post'].includes(i.category)).length
    const lenses    = items.filter(i => i.category === 'lenses').length
    const withImage = items.filter(i => i.image_url).length

    const byCat = {}
    items.forEach(i => { byCat[i.category] = (byCat[i.category] || 0) + 1 })

    return { total, cinematic, product, lenses, withImage, byCat }
  }, [items])

  if (loading) return <div className="admin-loading">جاري التحميل...</div>

  return (
    <div className="view active" id="view-stats">
      <div className="admin-header">
        <div className="view-title">الإحصائيات</div>
      </div>

      <div className="stats-grid" id="statsGrid">
        {[
          { num: stats.total,     label: 'إجمالي العناصر', cls: '' },
          { num: stats.cinematic, label: 'Cinematic',       cls: 'stat-card--teal' },
          { num: stats.product,   label: 'Product',         cls: 'stat-card--indigo' },
          { num: stats.lenses,    label: 'Lenses',          cls: '' },
          { num: stats.withImage, label: 'مع صورة',         cls: '' },
          { num: stats.total - stats.withImage, label: 'بدون صورة', cls: '' },
        ].map((s, i) => (
          <div key={i} className={`stat-card ${s.cls}`}>
            <div className="stat-num">{s.num}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}

        <div className="stat-breakdown">
          <h3 className="stat-breakdown-title">توزيع التصنيفات</h3>
          {Object.entries(stats.byCat)
            .sort((a, b) => b[1] - a[1])
            .map(([cat, cnt]) => (
              <div key={cat} className="stat-bar-row">
                <span className="stat-bar-label">{CAT_LABEL[cat] || cat}</span>
                <div className="stat-bar-track">
                  <div className="stat-bar-fill" style={{ width: `${stats.total ? Math.round(cnt / stats.total * 100) : 0}%` }} />
                </div>
                <span className="stat-bar-count">{cnt}</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  )
}
