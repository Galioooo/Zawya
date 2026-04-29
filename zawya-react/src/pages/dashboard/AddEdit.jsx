import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useLibrary } from '../../features/library/useLibrary'

const CATEGORIES = [
  'camera-work','composition','lighting','editing','storytelling',
  'genres','vfx','camera-angles','angles','styles',
  'product-lighting','advanced','post','lenses'
]

export default function AddEdit() {
  const navigate = useNavigate()
  const { id: editId } = useParams()
  const { items, saveItem, uploadImage } = useLibrary()

  const [form, setForm] = useState({
    title: '', name_ar: '', description: '', category: 'camera-work',
    difficulty: 'basic', prompt_part: '', tags: '', image_url: '',
  })
  const [imageFile, setImageFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [saving, setSaving] = useState(false)
  const [feedback, setFeedback] = useState('')

  // Load item if editing
  useEffect(() => {
    if (!editId || !items.length) return
    const item = items.find(i => i.id === editId)
    if (!item) return
    setForm({
      title:       item.title || '',
      name_ar:     item.name_ar || '',
      description: item.description || '',
      category:    item.category || 'camera-work',
      difficulty:  item.difficulty || 'basic',
      prompt_part: item.prompt_part || '',
      tags:        (item.tags || []).join(', '),
      image_url:   item.image_url || '',
    })
    if (item.image_url) setPreview(item.image_url)
  }, [editId, items])

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleFileChange(e) {
    const file = e.target.files[0]
    if (!file) return
    setImageFile(file)
    setPreview(URL.createObjectURL(file))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setSaving(true)
    setFeedback('')
    try {
      let imageUrl = form.image_url
      if (imageFile) imageUrl = await uploadImage(imageFile)

      const payload = {
        title:       form.title.trim(),
        name_ar:     form.name_ar.trim(),
        description: form.description.trim(),
        category:    form.category,
        difficulty:  form.difficulty,
        prompt_part: form.prompt_part.trim(),
        tags:        form.tags.split(',').map(t => t.trim()).filter(Boolean),
        image_url:   imageUrl || null,
      }

      await saveItem(payload, editId || null)
      setFeedback('✓ تم الحفظ بنجاح')
      setTimeout(() => navigate('/dashboard/library'), 800)
    } catch (err) {
      setFeedback(`خطأ: ${err.message}`)
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="view active" id="view-add">
      <div className="admin-header">
        <div className="view-title">{editId ? 'تعديل عنصر' : 'إضافة عنصر'}</div>
        <button className="btn-admin-ghost" onClick={() => navigate('/dashboard/library')}>← رجوع</button>
      </div>

      <form className="item-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="field-group">
            <label className="field-label">العنوان (EN) *</label>
            <input name="title" className="field-input" value={form.title} onChange={handleChange} required placeholder="e.g. Dutch Angle" />
          </div>
          <div className="field-group">
            <label className="field-label">الاسم بالعربي</label>
            <input name="name_ar" className="field-input" value={form.name_ar} onChange={handleChange} placeholder="مثال: الإطار المائل" />
          </div>
          <div className="field-group field-group--full">
            <label className="field-label">الوصف</label>
            <textarea name="description" className="field-input field-textarea" value={form.description} onChange={handleChange} rows={3} placeholder="وصف تفصيلي بالعربي..." />
          </div>
          <div className="field-group">
            <label className="field-label">التصنيف</label>
            <select name="category" className="field-input" value={form.category} onChange={handleChange}>
              {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="field-group">
            <label className="field-label">المستوى</label>
            <select name="difficulty" className="field-input" value={form.difficulty} onChange={handleChange}>
              <option value="basic">مبتدئ</option>
              <option value="intermediate">متوسط</option>
              <option value="advanced">متقدم</option>
            </select>
          </div>
          <div className="field-group field-group--full">
            <label className="field-label">الـ Prompt *</label>
            <input name="prompt_part" className="field-input" value={form.prompt_part} onChange={handleChange} required dir="ltr" placeholder="e.g. dutch angle, tilted camera, psychological tension" />
          </div>
          <div className="field-group field-group--full">
            <label className="field-label">Tags (مفصولة بفواصل)</label>
            <input name="tags" className="field-input" value={form.tags} onChange={handleChange} dir="ltr" placeholder="e.g. cinematic, tension, dramatic" />
          </div>
          <div className="field-group field-group--full">
            <label className="field-label">الصورة</label>
            <div className="image-upload-wrap">
              {preview && <img src={preview} alt="معاينة" className="image-preview" style={{ width: 120, height: 90, objectFit: 'cover', borderRadius: 8, marginBottom: 8 }} />}
              <input type="file" accept="image/*" onChange={handleFileChange} className="field-input" />
              <input name="image_url" className="field-input" value={form.image_url} onChange={handleChange} dir="ltr" placeholder="أو URL مباشر للصورة" style={{ marginTop: 8 }} />
            </div>
          </div>
        </div>

        {feedback && (
          <div style={{ padding: '0.5rem 0.75rem', borderRadius: 6, marginBottom: '1rem', background: feedback.startsWith('✓') ? 'rgba(34,197,94,.1)' : 'rgba(239,68,68,.1)', color: feedback.startsWith('✓') ? '#22c55e' : '#ef4444' }}>
            {feedback}
          </div>
        )}

        <div className="form-actions">
          <button type="submit" className="btn-admin-primary" disabled={saving}>
            {saving ? 'جاري الحفظ...' : (editId ? 'حفظ التعديلات' : 'إضافة العنصر')}
          </button>
          <button type="button" className="btn-admin-ghost" onClick={() => navigate('/dashboard/library')}>إلغاء</button>
        </div>
      </form>
    </div>
  )
}
