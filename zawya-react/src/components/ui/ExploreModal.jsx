export function ExploreModal({ open, onClose, onSelect }) {
  if (!open) return null

  return (
    <div className="modal-overlay" style={{ display: 'flex' }} onClick={e => { if (e.target.classList.contains('modal-overlay')) onClose() }}>
      <div className="modal-box explore-modal-box">
        <button className="modal-close" onClick={onClose}>&#x2715;</button>
        <p className="modal-eyebrow">تصفح المكتبة</p>
        <h2 className="modal-title">عايز تفهم إيه؟</h2>
        <p className="explore-modal-sub">اختار المكتبة اللي تناسب شغلك</p>
        <div className="explore-cards">
          <button className="explore-card explore-card--cinematic" onClick={() => { onSelect('cinematic'); onClose() }}>
            <div className="explore-card-left">
              <div className="explore-card-icon explore-icon--purple">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="2.18"/>
                  <line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/>
                  <line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/>
                  <line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/>
                  <line x1="17" y1="7" x2="22" y2="7"/>
                </svg>
              </div>
              <div className="explore-card-body">
                <strong>مكتبة Cinematic</strong>
                <span>زوايا تصوير • حركة كاميرا • إضاءة • عدسات</span>
              </div>
            </div>
            <div className="explore-card-right">
              <em className="explore-card-badge explore-badge--purple">165+</em>
              <span className="explore-card-arrow">&#x2190;</span>
            </div>
          </button>

          <button className="explore-card explore-card--product" onClick={() => { onSelect('product'); onClose() }}>
            <div className="explore-card-left">
              <div className="explore-card-icon explore-icon--cyan">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                  <circle cx="12" cy="13" r="4"/>
                </svg>
              </div>
              <div className="explore-card-body">
                <strong>مكتبة Product</strong>
                <span>زوايا المنتج • إضاءة • خلفيات • ستايل</span>
              </div>
            </div>
            <div className="explore-card-right">
              <em className="explore-card-badge explore-badge--cyan">67+</em>
              <span className="explore-card-arrow">&#x2190;</span>
            </div>
          </button>
        </div>
      </div>
    </div>
  )
}
