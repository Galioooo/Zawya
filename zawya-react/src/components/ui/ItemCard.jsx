import { productPhotoData } from '../../data/productPhoto'
import { diffLabel } from '../../data/index'

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
)

export function ItemCard({ item, showMode = false, onOpen, onCopy }) {
  const isProduct = productPhotoData.some(p => p.id === item.id)

  return (
    <div
      className={`card ${isProduct ? 'card--amber' : ''}`}
      onClick={() => onOpen?.(item.id)}
      style={{ cursor: 'pointer' }}
    >
      <div className="card-img-wrap">
        <img
          className="card-img"
          src={`/images/${item.id}.jpg`}
          alt={item.nameAr}
          onError={e => { e.target.src = '/images/placeholder.png' }}
          loading="lazy"
        />
        <div className="card-badges">
          {item.catAr && <span className="badge badge-cat">{item.catAr}</span>}
          {item.diff && (
            <span className={`badge badge-diff badge-${item.diff}`}>
              {diffLabel(item.diff)}
            </span>
          )}
        </div>
      </div>

      <div className="card-body">
        <div className="card-name-en">{item.nameEn}</div>
        <div className="card-name-ar">{item.nameAr}</div>
        <p className="card-desc">{item.desc}</p>
      </div>

      <div className="card-footer">
        <span className="card-hint">اضغط للتفاصيل</span>
        <button
          className={`btn-copy-prompt ${isProduct ? 'btn-copy--amber' : ''}`}
          onClick={e => { e.stopPropagation(); onCopy?.(item.prompt, item.nameAr) }}
        >
          <CopyIcon /> نسخ
        </button>
      </div>
    </div>
  )
}
