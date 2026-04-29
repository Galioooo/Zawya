import { useState, useCallback } from 'react'

export function useToast() {
  const [toast, setToast] = useState(null)

  const showToast = useCallback((msg) => {
    setToast(msg)
    setTimeout(() => setToast(null), 2200)
  }, [])

  const copyText = useCallback((text, name = '') => {
    navigator.clipboard.writeText(text).then(() => {
      showToast(name ? `✓ تم نسخ ${name}` : '✓ تم النسخ')
    }).catch(() => {
      // Fallback
      const el = document.createElement('textarea')
      el.value = text
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      showToast('✓ تم النسخ')
    })
  }, [showToast])

  return { toast, showToast, copyText }
}
