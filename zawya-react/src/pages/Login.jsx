import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/AuthContext'
import '../styles/admin.css'

export default function Login() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      await signIn(email, password)
      navigate('/dashboard/library', { replace: true })
    } catch (err) {
      setError(err.message || 'فشل تسجيل الدخول')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-body" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="login-wrap">
        <div className="login-card">
          <div className="login-brand">
            <img src="/images/logo-small.png" alt="زاوية" onError={e => { e.target.style.display = 'none' }} />
            <span className="login-brand-text">زاوية</span>
          </div>

          <h1 className="login-title">Admin Dashboard</h1>
          <p className="login-sub">تسجيل دخول المشرف</p>

          <form className="login-form" onSubmit={handleSubmit}>
            <div className="field-group">
              <label className="field-label">البريد الإلكتروني</label>
              <input
                type="email"
                className="field-input"
                placeholder="admin@zawya.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                autoComplete="email"
              />
            </div>
            <div className="field-group">
              <label className="field-label">كلمة المرور</label>
              <input
                type="password"
                className="field-input"
                placeholder="••••••••"
                value={password}
                onChange={e => setPassword(e.target.value)}
                required
                autoComplete="current-password"
              />
            </div>

            {error && (
              <div className="login-error" style={{ color: '#ef4444', fontSize: '0.85rem', marginBottom: '0.75rem', padding: '0.5rem', background: 'rgba(239,68,68,.1)', borderRadius: '6px' }}>
                {error}
              </div>
            )}

            <button type="submit" className="login-btn" disabled={loading}>
              {loading ? 'جاري الدخول...' : 'تسجيل الدخول'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
