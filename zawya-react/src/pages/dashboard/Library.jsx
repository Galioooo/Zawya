import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLibrary } from '../../features/library/useLibrary'

const CAT_LABELS = {
  'camera-work': 'حركة الكاميرا', 'composition': 'تكوين', 'lighting': 'إضاءة',
  'editing': 'مونتاج', 'storytelling': 'سرد', 'genres': 'أنواع', 'vfx': 'VFX',
  'camera-angles': 'زوايا', 'angles': 'زوايا منتج', 'styles': 'ستايلات',
  'product-lighting': 'إضاءة منتج', 'advanced': 'متقدم', 'post': 'بوست', 'lenses': 'عدسات',
}

export default function Library() {
  const navigate = useNavigate()
  const { items, loading, deleteItem } = useLibrary()
  const [search, setSearch] = useState('')
  const [catFilter, setCatFilter] = useState('')
  const [deleteId, setDeleteId] = useState(null)

  const filtered = useMemo(() => {
    let list = items
    if (search) list = list.filter(i =>
      i.title?.toLowerCase().includes(search.toLowerCase()) ||
      i.description?.includes(search)
    )
    if (catFilter === 'cinematic') list = list.filter(i => ['camera-work','composition','lighting','editing','storytelling','genres','vfx','camera-angles'].includes(i.category))
    else if (catFilter === 'product') list = list.filter(i => ['angles','styles','product-lighting','advanced','post'].includes(i.category))
    else if (catFilter === 'lenses') list = list.filter(i => i.category === 'lenses')
    return list
  }, [items, search, catFilter])

  async function handleDelete() {
    if (!deleteId) return
    try {
      await deleteItem(deleteId)
      setDeleteId(null)
    } catch (e) { alert(e.message) }
  }

  return (
    <div className="view active" id="view-library">
      <div className="admin-header">
        <div className="view-title">المكتبة</div>
        <button className="btn-admin-primary" onClick={() => navigate('/dashboard/add')}>+ إضافة عنصر</button>
      </div>

      <div className="library-controls">
        <input
          type="text"
          className="admin-search"
          placeholder="ابحث عن عنصر..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
        <select className="admin-select" value={catFilter} onChange={e => setCatFilter(e.target.value)}>
          <option value="">كل الفئات</option>
          <option value="cinematic">Cinematic</option>
          <option value="product">Product</option>
          <option value="lenses">Lenses</option>
        </select>
      </div>

      {loading && <div className="admin-loading">جاري التحميل...</div>}

      <div className="library-grid" id="libraryGrid">
        {filtered.map(item => (
          <div key={item.id} className="item-card">
            <div className="item-card-img">
              {item.image_url
                ? <img src={item.image_url} alt={item.title} loading="lazy" onError={e => { e.target.parentElement.innerHTML = '<div class="img-placeholder"></div>' }} />
                : <div className="img-placeholder" />
              }
              <span className="item-badge">{CAT_LABELS[item.category] || item.category}</span>
            </div>
            <div className="item-card-body">
              <div className="item-title">{item.title || '—'}</div>
              <div className="item-title-ar">{item.name_ar || ''}</div>
              <p className="item-desc">{(item.description || '').substring(0, 80)}{item.description?.length > 80 ? '…' : ''}</p>
              <div className="item-prompt" dir="ltr">{(item.prompt_part || '').substring(0, 60)}…</div>
            </div>
            <div className="item-card-footer">
              <button className="btn-icon btn-edit" onClick={() => navigate(`/dashboard/edit/${item.id}`)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                تعديل
              </button>
              <button className="btn-icon btn-delete" onClick={() => setDeleteId(item.id)}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                حذف
              </button>
            </div>
          </div>
        ))}
        {!loading && filtered.length === 0 && (
          <div className="empty-state">لا توجد عناصر{search ? ` تطابق "${search}"` : ''}</div>
        )}
      </div>

      {/* Delete confirm modal */}
      {deleteId && (
        <div className="modal-overlay" style={{ display: 'flex' }}>
          <div className="modal-box" style={{ maxWidth: 400 }}>
            <h3 style={{ marginBottom: '1rem' }}>تأكيد الحذف</h3>
            <p style={{ color: 'var(--admin-muted, #888)', marginBottom: '1.5rem' }}>هل أنت متأكد من حذف هذا العنصر؟ لا يمكن التراجع.</p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button className="btn-admin-ghost" onClick={() => setDeleteId(null)}>إلغاء</button>
              <button className="btn-admin-danger" onClick={handleDelete}>حذف</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
