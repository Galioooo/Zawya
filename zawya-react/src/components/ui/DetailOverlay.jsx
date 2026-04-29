import { useEffect } from 'react'
import { diffLabel } from '../../data/index'

const POPUP_EXTRA = {
  'aerial-shot':        { when: 'استخدمها لتأسيس المكان وإظهار ضخامة البيئة.', tips: ['اجعل الحركة بطيئة وناعمة', 'استخدمها في بداية المشهد', 'رائعة مع مناظر واسعة'] },
  'close-up':           { when: 'لكشف المشاعر الدقيقة أو تفاصيل مهمة.', tips: ['الإضاءة الناعمة أفضل مع الوجوه', 'ركّز على العين أو التفصيلة', 'استخدمها في لحظات الذروة'] },
  'dutch-angle':        { when: 'للتعبير عن التوتر النفسي أو عدم الاستقرار.', tips: ['درجات قليلة من الميل تكفي', 'تعمل جيداً مع الإضاءة المنخفضة', 'استخدمها بحذر'] },
  'dolly-shot':         { when: 'للدخول المكثف نحو موضوع أو كشف البيئة بتراجع.', tips: ['الحركة لازم تكون ناعمة', 'اجمعها مع موسيقى', 'الدولي للأمام يُحكم القبضة'] },
  'golden-hour':        { when: 'لأي مشهد خارجي يحتاج دفئاً ورومانسية.', tips: ['الوقت محدود خطط مسبقاً', 'الألوان الدافئة مع البشرة رائعة', 'جرّب السيلويت أمام الشمس'] },
  'slow-motion':        { when: 'لتمديد لحظة مهمة وإظهار تفاصيل الحركة.', tips: ['اختر اللحظة الصحيحة', 'الإضاءة الجيدة ضرورية', 'اجمعها مع موسيقى'] },
  'film-noir':          { when: 'لمشهد يحتاج جواً غامضاً وكلاسيكياً.', tips: ['الأسود والأبيض مع ظلال قوية', 'المطر والنيون يعززان الجو', 'الشخصيات الغامضة تكتمل بهذا'] },
  'chiaroscuro':        { when: 'للمشاهد الدرامية التي تحتاج تباين قوي.', tips: ['مصدر ضوء واحد قوي هو السر', 'اترك مناطق كبيرة في الظلام', 'مستوحى من لوحات كارافاجيو'] },
  'rule-of-thirds':     { when: 'لأي تكوين يحتاج توازناً طبيعياً.', tips: ['ضع العناصر المهمة على الخطوط', 'لا تضع الموضوع في المنتصف دائماً', 'تعمل مع كل أنواع اللقطات'] },
  'montage':            { when: 'لضغط الوقت أو بناء الزخم العاطفي.', tips: ['الإيقاع الموسيقي يحدد سرعة القطع', 'اختر لقطات متنوعة الزوايا', 'لا تطل المونتاج أكثر من اللازم'] },
  'pp-front':           { when: 'الزاوية الافتراضية لأي متجر إلكتروني.', tips: ['خلفية بيضاء نظيفة تناسبها', 'تأكد المنتج نظيف', 'الإضاءة المتساوية ضرورية'] },
  'pp-three-quarter':   { when: 'مع منتجات لها عمق وأبعاد.', tips: ['45 درجة هي المسافة المثالية', 'تُظهر الجانبين معاً', 'أضف إضاءة جانبية'] },
  'pp-lifestyle-full':  { when: 'لبناء الارتباط العاطفي مع المشتري.', tips: ['اختر بيئة تعكس الجمهور', 'المنتج لازم يكون واضحاً', 'الإضاءة الطبيعية أفضل'] },
  'pp-top-down':        { when: 'للمنتجات المسطحة وإنستجرام.', tips: ['الترتيب الجمالي هو كل شيء', 'ألوان متناسقة', 'الضوء الطبيعي مثالي'] },
  'pp-splash':          { when: 'لمنتجات النظافة والمشروبات.', tips: ['سرعة شاتر عالية 1/2000+', 'الإضاءة القوية ضرورية', 'تدرب كثيراً'] },
  'pp-soft-box':        { when: 'الاستخدام اليومي لمعظم المنتجات.', tips: ['الأكبر يعطي ضوء أناعم', 'ضعه قريباً', 'أضف عاكساً'] },
  'pp-natural-light':   { when: 'للمنتجات الطبيعية والعضوية.', tips: ['قرب النافذة الشمالية أفضل', 'الغيوم تُعطي ضوء ناعم', 'الساعة الذهبية رائعة'] },
}

const DEF_EXTRA = {
  when: 'استخدم هذه التقنية حين تريد إضافة عمق وتأثير بصري خاص.',
  tips: ['اعرف الهدف قبل التطبيق', 'جرّبها مع إضاءة مختلفة', 'ادرس أمثلة ناجحة'],
}

const XIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
  </svg>
)
const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
)

export function DetailOverlay({ item, mode, onClose, onCopy }) {
  const extra = POPUP_EXTRA[item?.id] || DEF_EXTRA
  const isProd = mode === 'product'
  const accentClass = isProd ? 'accent--amber' : 'accent--purple'

  // Close on Escape
  useEffect(() => {
    const handler = e => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  // Prevent body scroll when open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  if (!item) return null

  return (
    <div
      className="detail-overlay open"
      id="detailOverlay"
      onClick={e => { if (e.target.id === 'detailOverlay') onClose() }}
    >
      <div className="detail-modal">
        <button className="detail-close" onClick={onClose}>
          <XIcon />
        </button>

        <div className="detail-hero">
          <div className="detail-img-wrap">
            <img
              src={`/images/${item.id}.jpg`}
              alt={item.nameAr}
              onError={e => { e.target.src = '/images/placeholder.png' }}
              className="detail-img"
            />
          </div>
          <div className="detail-info">
            <div className="detail-badges">
              {item.catAr && <span className="badge badge-cat">{item.catAr}</span>}
              {item.diff && (
                <span className={`badge badge-diff badge-${item.diff}`}>
                  {diffLabel(item.diff)}
                </span>
              )}
            </div>
            <h1 className="detail-title-en" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text)', marginBottom: 4, letterSpacing: 'normal', textTransform: 'none', fontFamily: 'inherit' }}>
              {item.nameEn}
            </h1>
            <div className="detail-title-ar" style={{ fontSize: '.85rem', fontWeight: 400, color: 'var(--muted)', marginBottom: 'var(--s2)', fontFamily: 'inherit', letterSpacing: 0 }}>
              {item.nameAr}
            </div>
            <p className="detail-desc">{item.desc}</p>
          </div>
        </div>

        <div className="detail-body">
          <div className="detail-section">
            <div className={`detail-section-label ${accentClass}`}>متى تستخدمها</div>
            <p className="detail-section-text">{extra.when}</p>
          </div>
          <div className="detail-section">
            <div className={`detail-section-label ${accentClass}`}>أفضل الممارسات</div>
            <ul className="detail-tips">
              {extra.tips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
          </div>
          <div className={`detail-prompt-box ${isProd ? 'prompt-box--amber' : ''}`}>
            <div className="detail-prompt-label">PROMPT TEMPLATE</div>
            <div className="detail-prompt-text">{item.prompt}</div>
            <button
              className={`detail-prompt-copy ${isProd ? 'btn--amber' : ''}`}
              onClick={() => onCopy(item.prompt, item.nameAr)}
            >
              <CopyIcon /> نسخ الـ Prompt
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
