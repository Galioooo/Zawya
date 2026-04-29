export function ModeModal({ open, onClose, onSelect }) {
  if (!open) return null

  return (
    <div className="modal-overlay" style={{ display: 'flex' }} onClick={e => { if (e.target.classList.contains('modal-overlay')) onClose() }}>
      <div className="modal-box">
        <button className="modal-close" onClick={onClose}>&#x2715;</button>
        <p className="modal-eyebrow">اختار وابدأ</p>
        <h2 className="modal-title">إيه اللي عايز تعمله؟</h2>
        <div className="modal-cards">
          <button className="modal-card" onClick={() => { onSelect('cinematic'); onClose() }}>
            <div className="modal-card-glow" style={{ background: '#8B5CF6' }}></div>
            <div className="modal-icon modal-icon--purple">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="2.18"/>
                <line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/>
                <line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/>
                <line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/>
                <line x1="17" y1="7" x2="22" y2="7"/>
              </svg>
            </div>
            <strong>Cinematic</strong>
            <span>زوايا، إضاءة، حركة كاميرا</span>
            <em className="modal-badge modal-badge--purple">165+ تقنية</em>
          </button>

          <button className="modal-card" onClick={() => { onSelect('product'); onClose() }}>
            <div className="modal-card-glow" style={{ background: '#22D3EE' }}></div>
            <div className="modal-icon modal-icon--cyan">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
                <circle cx="12" cy="13" r="4"/>
              </svg>
            </div>
            <strong>Product</strong>
            <span>زوايا المنتج، إضاءة، خلفيات</span>
            <em className="modal-badge modal-badge--cyan">67+ تقنية</em>
          </button>
        </div>
      </div>
    </div>
  )
}
