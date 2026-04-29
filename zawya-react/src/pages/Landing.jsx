import { useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { DotsCanvas } from '../components/canvas/DotsCanvas'

const ROTATING_WORDS = ['فيديو', 'صورة', 'Prompt', 'مشهد', 'محتوى']

function useRotatingWord(words, interval = 2200) {
  const elRef = useRef(null)
  const idxRef = useRef(0)

  useEffect(() => {
    const el = elRef.current
    if (!el) return

    function update() {
      el.style.opacity = '0'
      el.style.transform = 'translateY(8px)'
      setTimeout(() => {
        el.textContent = words[idxRef.current % words.length]
        idxRef.current++
        el.style.transition = 'opacity .35s, transform .35s'
        el.style.opacity = '1'
        el.style.transform = 'translateY(0)'
      }, 200)
    }

    update()
    const timer = setInterval(update, interval)
    return () => clearInterval(timer)
  }, [words, interval])

  return elRef
}

function useMouseGlow() {
  useEffect(() => {
    const el = document.getElementById('mouseGlow')
    if (!el) return
    const handler = e => {
      el.style.left = e.clientX + 'px'
      el.style.top = e.clientY + 'px'
    }
    window.addEventListener('mousemove', handler, { passive: true })
    return () => window.removeEventListener('mousemove', handler)
  }, [])
}

function useLandingGSAP() {
  useEffect(() => {
    if (typeof window.gsap === 'undefined') return
    const gsap = window.gsap
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.fromTo('.landing-eyebrow', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .5 })
      .fromTo('.landing-logo',    { opacity: 0, y: 22, scale: .93 }, { opacity: 1, y: 0, scale: 1, duration: .6 }, '-=.25')
      .fromTo('.landing-title',   { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .55 }, '-=.35')
      .fromTo('.landing-sub',     { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .45 }, '-=.35')
      .fromTo('.landing-cta-row', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: .4 }, '-=.3')
      .fromTo('.landing-stats',   { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .35 }, '-=.25')
  }, [])
}

export default function Landing({ onStartNow, onExplore }) {
  const navigate = useNavigate()
  const rotWordRef = useRotatingWord(ROTATING_WORDS)
  useMouseGlow()
  useLandingGSAP()

  const scrollToShowcase = useCallback(() => {
    const el = document.getElementById('libShowcase')
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }, [])

  return (
    <div className="page page-landing active" id="pageLanding">
      <div className="bg-glow bg-glow--purple" />
      <div className="bg-glow bg-glow--cyan" />

      {/* ── Hero ── */}
      <section className="hero" style={{ position: 'relative' }}>
        <DotsCanvas />

        <div className="hero-brand">
          <img src="/images/logo-big.png" alt="زاوية" className="hero-brand-big landing-logo" onError={e => { e.target.style.display = 'none' }} />
        </div>

        <h1 className="hero-title landing-title">
          <span className="hero-title-static">من فكرة لـ</span>
          <span className="rot-wrap grad-text">
            <span ref={rotWordRef} id="rotWord" />
          </span>
        </h1>

        <p className="hero-sub landing-sub">
          زاوية بتعرفك الزوايا والإضاءة والستايل — وبتجمعهم في prompt يفهمه الـ AI
        </p>

        <div className="hero-btns landing-cta-row">
          <button className="btn-primary" onClick={scrollToShowcase}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5L12 3z"/></svg>
            ابدأ الآن
          </button>
          <button className="btn-ghost" onClick={onExplore}>استكشف المكتبة ←</button>
        </div>

        <div className="unified-strip landing-stats">
          <div className="unified-stats">
            <div className="stat-item"><b>232+</b><span>تقنية موثقة</span></div>
            <div className="stat-sep" />
            <div className="stat-item"><b>165+</b><span>سينمائية</span></div>
            <div className="stat-sep" />
            <div className="stat-item"><b>67+</b><span>تصوير منتجات</span></div>
          </div>
          <div className="unified-divider" />
          <div className="unified-how">
            <div className="how-inline-step">
              <span className="how-inline-num">01</span>
              <span className="how-inline-text">اختر النوع</span>
            </div>
            <div className="how-inline-arrow">→</div>
            <div className="how-inline-step">
              <span className="how-inline-num">02</span>
              <span className="how-inline-text">اختر التقنيات</span>
            </div>
            <div className="how-inline-arrow">→</div>
            <div className="how-inline-step">
              <span className="how-inline-num">03</span>
              <span className="how-inline-text">احصل على Prompt</span>
            </div>
          </div>
          <div className="unified-infinity">
            <span className="how-inf-icon">∞</span>
            <span className="how-inf-text">عدد لا نهائي من الـ prompts الممكنة</span>
          </div>
        </div>
      </section>

      {/* ── Library Showcase ── */}
      <section className="library-showcase" id="libShowcase">
        <p className="section-label">Prompt Builder</p>
        <h2 className="showcase-title">اختار نوع شغلك وابدأ فوراً</h2>
        <div className="lib-strips">
          <button className="lib-strip lib-strip--cinema" onClick={() => navigate('/builder/cinematic')}>
            <div className="lib-strip-icon lib-strip-icon--teal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/><line x1="17" y1="7" x2="22" y2="7"/></svg>
            </div>
            <div className="lib-strip-body">
              <strong>Cinematic</strong>
              <span>زوايا · إضاءة · حركة كاميرا · عدسات</span>
            </div>
            <span className="lib-strip-count lib-strip-count--teal">165+ تقنية</span>
            <span className="lib-strip-cta">ابدأ البناء ←</span>
          </button>

          <button className="lib-strip lib-strip--product" onClick={() => navigate('/builder/product')}>
            <div className="lib-strip-icon lib-strip-icon--indigo">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>
            </div>
            <div className="lib-strip-body">
              <strong>Product</strong>
              <span>زوايا المنتج · إضاءة · خلفيات · ستايل</span>
            </div>
            <span className="lib-strip-count lib-strip-count--indigo">67+ تقنية</span>
            <span className="lib-strip-cta">ابدأ البناء ←</span>
          </button>
        </div>
      </section>

      {/* ── Value Strip ── */}
      <div className="value-strip">
        <div className="value-item">
          <div className="value-icon">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M9 21V9"/></svg>
          </div>
          <div><div className="value-big">232+</div><div className="value-label">تقنية موثقة ومصنفة</div></div>
        </div>
        <div className="value-sep" />
        <div className="value-item">
          <div className="value-icon value-icon--rust">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
          </div>
          <div><div className="value-big">Prompt Builder</div><div className="value-label">يبني الـ prompt تلقائياً</div></div>
        </div>
        <div className="value-sep" />
        <div className="value-item">
          <div className="value-icon">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
          </div>
          <div><div className="value-big">مجاناً 100%</div><div className="value-label">no subscription</div></div>
        </div>
      </div>

      {/* ── Prompt Template ── */}
      <section className="prompt-template-section">
        <h2 className="showcase-title">كل Prompt بيتبنى من 4 عناصر</h2>
        <div className="template-formula">
          {[
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>, label: 'زاوية التصوير', example: 'Dutch Angle' },
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/></svg>, label: 'الإضاءة', example: 'Golden Hour' },
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/></svg>, label: 'العدسة', example: '35mm Lens' },
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.18"/><line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/><line x1="17" y1="7" x2="22" y2="7"/></svg>, label: 'الستايل', example: 'Film Grain' },
          ].map((block, i, arr) => (
            <div key={i} style={{ display: 'contents' }}>
              <div className="tmpl-block">
                <div className="tmpl-icon">{block.icon}</div>
                <div className="tmpl-label">{block.label}</div>
                <div className="tmpl-example">{block.example}</div>
              </div>
              {i < arr.length - 1 && <div className="tmpl-op">+</div>}
            </div>
          ))}
          <div className="tmpl-eq">=</div>
          <div className="tmpl-result">
            <div className="tmpl-result-label">Prompt</div>
            <div className="tmpl-result-sub">جاهز للـ AI</div>
          </div>
        </div>
      </section>

      {/* ── Bottom CTA ── */}
      <section className="landing-cta-section landing-cta-section--text" id="bottomCta" onClick={onStartNow} style={{ cursor: 'pointer' }}>
        <div className="cta-section-inner">
          <p className="section-label">جاهز تبدأ؟</p>
          <h2 className="cta-section-title">ابني prompt احترافي دلوقتي</h2>
          <p className="cta-section-sub">مجاني تماماً &nbsp;•&nbsp; لا حاجة للتسجيل &nbsp;•&nbsp; ابدأ في ثوانٍ</p>
          <div className="cta-scroll-hint">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="18 15 12 9 6 15"/></svg>
            <span>اضغط للبدء</span>
          </div>
        </div>
      </section>
    </div>
  )
}
