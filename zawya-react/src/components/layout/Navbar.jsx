import { useState, useRef, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const HomeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V9.5z"/>
    <polyline points="9 21 9 12 15 12 15 21"/>
  </svg>
)
const StarIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/>
  </svg>
)
const SearchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" width="15" height="15">
    <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
  </svg>
)

export function Navbar({ onStartNow, onExplore, breadcrumb = [] }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')
  const inputRef = useRef(null)

  const isLanding = location.pathname === '/'
  const showSearch = !isLanding

  function handleSearch(e) {
    if (e.key === 'Enter' && searchVal.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchVal.trim())}`)
      setSearchVal('')
      setSearchOpen(false)
    }
  }

  useEffect(() => {
    if (searchOpen) inputRef.current?.focus()
  }, [searchOpen])

  return (
    <nav className="navbar" id="navbar">
      <div className="navbar-inner">

        {/* Logo / Home */}
        <button className="nav-logo nav-home-btn" onClick={() => navigate('/')} title="الرئيسية">
          <HomeIcon />
        </button>

        {/* Center */}
        <div className="nav-center" id="navCenter">
          <button className="nav-link" onClick={() => onExplore?.()}>
            استكشف المكتبة
          </button>
          <button className="nav-link" onClick={() => navigate('/story')}>
            جاليو
          </button>

          {/* Search */}
          {showSearch && (
            <div className={`search-wrap ${searchOpen ? '' : 'hidden'}`} id="searchWrap">
              <SearchIcon />
              <input
                ref={inputRef}
                type="text"
                value={searchVal}
                onChange={e => setSearchVal(e.target.value)}
                onKeyDown={handleSearch}
                placeholder="ابحث عن تقنية..."
                className="search-input"
                autoComplete="off"
              />
              <button className="search-clear" onClick={() => { setSearchVal(''); setSearchOpen(false) }} aria-label="مسح">✕</button>
            </div>
          )}

          {/* Breadcrumb */}
          {breadcrumb.length > 0 && !searchOpen && (
            <nav className="breadcrumb" id="breadcrumb">
              {breadcrumb.map((crumb, i) => (
                <span key={i}>
                  {i > 0 && <span className="bc-sep">›</span>}
                  {crumb.onClick
                    ? <button className="bc-item bc-link" onClick={crumb.onClick}>{crumb.label}</button>
                    : <span className="bc-item">{crumb.label}</span>
                  }
                </span>
              ))}
            </nav>
          )}
        </div>

        {/* Search toggle + CTA */}
        {showSearch && !searchOpen && (
          <button className="nav-search-btn" onClick={() => setSearchOpen(true)} title="بحث" style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', padding: '6px' }}>
            <SearchIcon />
          </button>
        )}

        <button className="nav-cta" onClick={() => onStartNow?.()}>
          <StarIcon /> ابدأ الآن
        </button>
      </div>
    </nav>
  )
}
