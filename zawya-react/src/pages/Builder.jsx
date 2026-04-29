import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { useBuilder } from '../features/builder/useBuilder'
import { B_TABS, PB_TABS, buildBDATA, buildPBDATA } from '../features/builder/builderConfig'

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="13" height="13" rx="2"/>
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>
  </svg>
)
const FilmIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="2.18"/>
    <line x1="7" y1="2" x2="7" y2="22"/><line x1="17" y1="2" x2="17" y2="22"/>
    <line x1="2" y1="12" x2="22" y2="12"/><line x1="2" y1="7" x2="7" y2="7"/>
    <line x1="2" y1="17" x2="7" y2="17"/><line x1="17" y1="17" x2="22" y2="17"/>
    <line x1="17" y1="7" x2="22" y2="7"/>
  </svg>
)
const CameraIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
    <circle cx="12" cy="13" r="4"/>
  </svg>
)

function BuilderUI({ tabs, data, isAmber, copyText }) {
  const {
    selections, activeTab, prompt, suggestions,
    tabDots, toggleChip, selectTab, selectSuggestion, reset,
  } = useBuilder(tabs, data)

  const ac = isAmber ? 'b--amber' : ''

  return (
    <div className={`bnew ${ac}`}>
      {/* Header */}
      <div className="bnew-header">
        <div className="bnew-title">
          {isAmber ? <><CameraIcon /> Product Builder</> : <><FilmIcon /> Cinematic Builder</>}
        </div>
        <div className="bnew-hint">اختر من كل تصنيف لبناء الـ Prompt</div>
      </div>

      {/* Tabs */}
      <div className="bnew-tabs">
        {tabs.map(t => (
          <button
            key={t.key}
            className={`btab ${ac} ${activeTab === t.key ? 'btab--on' : ''}`}
            onClick={() => selectTab(t.key)}
          >
            <span className="btab-ar">{t.ar}</span>
            <span className="btab-en">{t.en}</span>
            <span className={`btab-dot ${tabDots[t.key] ? 'btab-dot--on' : ''}`} />
          </button>
        ))}
      </div>

      {/* Panels */}
      <div className="bnew-panels">
        {tabs.map(t => (
          <div
            key={t.key}
            className={`bnew-panel ${activeTab === t.key ? 'bnew-panel--on' : ''}`}
            data-panel={t.key}
          >
            {(data[t.key] || []).map((item, idx) => (
              <button
                key={idx}
                className={`bchip ${ac} ${selections[t.key] === idx ? 'bchip--sel' : ''}`}
                onClick={() => toggleChip(t.key, idx)}
                title={item.ar}
              >
                <span className="bchip-en">{item.en}</span>
                <span className="bchip-ar">{item.ar}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Smart Suggestions */}
      {suggestions.length > 0 && (
        <div className="bsugg-wrap" style={{ display: 'flex' }}>
          <span className="bsugg-label">مقترح</span>
          <div className="bsugg-chips">
            {suggestions.map((s, i) => (
              <button
                key={i}
                className={`bsugg-chip ${ac}`}
                onClick={() => selectSuggestion(s.key, s.idx)}
              >
                {s.item.en}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sticky output */}
      <div className={`bnew-sticky ${prompt ? 'bnew-sticky--pulse' : ''}`}>
        <div className="bnew-prompt-wrap">
          <span className="bnew-prompt-label">Prompt</span>
          <div className={`bnew-prompt-text ${prompt ? 'bnew-prompt--has' : ''}`}>
            {prompt || <span className="bnew-ph">اختر من التصنيفات أعلاه…</span>}
          </div>
        </div>
        <div className="bnew-actions">
          <button
            className={`bnew-copy ${ac}`}
            onClick={() => prompt && copyText(prompt, isAmber ? 'Product Builder' : 'Cinematic Builder')}
            disabled={!prompt}
          >
            <CopyIcon /> نسخ
          </button>
          <button className="bnew-reset" onClick={reset} title="إعادة تعيين">↺</button>
        </div>
      </div>
    </div>
  )
}

export default function Builder({ copyText }) {
  const { mode } = useParams()
  const isProduct = mode === 'product'

  const tabs = isProduct ? PB_TABS : B_TABS
  const data = useMemo(() => isProduct ? buildPBDATA() : buildBDATA(), [isProduct])

  return (
    <div className="page page-builder active">
      <div className="builder-container">
        <BuilderUI
          tabs={tabs}
          data={data}
          isAmber={isProduct}
          copyText={copyText}
        />
      </div>
    </div>
  )
}
