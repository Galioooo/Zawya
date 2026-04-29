import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { CATEGORIES, MODES } from '../data/index'
import { CategoryCard } from '../components/ui/CategoryCard'

const ZapIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
)

export default function Categories() {
  const { mode } = useParams()
  const navigate = useNavigate()
  const cats = CATEGORIES[mode] || []
  const isProd = mode === 'product'

  // GSAP animate cards in
  useEffect(() => {
    if (typeof window.gsap === 'undefined') return
    window.gsap.fromTo('.cat-card', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: .4, ease: 'power3.out', stagger: .06, delay: .08 })
  }, [mode])

  return (
    <div className="page page-categories active">
      <div className="page-header">
        <div className="page-header-title">
          <span className={`page-mode-badge ${isProd ? 'badge--amber' : 'badge--purple'}`}>
            {MODES[mode]?.ar}
          </span>
        </div>
        <div className="page-header-sub">اختر القسم الذي تريد استعراضه</div>
      </div>

      <div className="categories-grid">
        {cats.map(cat => (
          <CategoryCard
            key={cat.id}
            cat={cat}
            isProduct={isProd}
            onClick={catId => navigate(`/library/${mode}/${catId}`)}
          />
        ))}
      </div>

      {/* Builder entry */}
      <div className={`builder-entry ${isProd ? 'builder-entry--amber' : ''}`}>
        <div className="builder-entry-inner">
          <div className="builder-entry-icon">
            <ZapIcon />
          </div>
          <div className="builder-entry-text">
            <div className="builder-entry-title">
              {isProd ? 'Product Builder' : 'Cinematic Builder'}
            </div>
            <div className="builder-entry-sub">ادمج التقنيات وابنِ Prompt احترافي في ثوانٍ</div>
          </div>
          <button
            className="btn-primary btn-primary--sm"
            onClick={() => navigate(`/builder/${mode}`)}
          >
            ابدأ الآن
          </button>
        </div>
      </div>
    </div>
  )
}
