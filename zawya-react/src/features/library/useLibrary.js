import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../../lib/supabase'

const TABLE = 'library_items'
const BUCKET = 'item-images'

export function useLibrary() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from(TABLE)
      .select('*')
      .order('created_at', { ascending: false })
    if (error) setError(error.message)
    else setItems(data || [])
    setLoading(false)
  }, [])

  useEffect(() => { load() }, [load])

  async function saveItem(payload, editId = null) {
    if (editId) {
      const { error } = await supabase.from(TABLE).update(payload).eq('id', editId)
      if (error) throw error
    } else {
      const { error } = await supabase.from(TABLE).insert(payload)
      if (error) throw error
    }
    await load()
  }

  async function deleteItem(id) {
    const { error } = await supabase.from(TABLE).delete().eq('id', id)
    if (error) throw error
    await load()
  }

  async function uploadImage(file) {
    const ext = file.name.split('.').pop()
    const path = `${Date.now()}.${ext}`
    const { error } = await supabase.storage.from(BUCKET).upload(path, file)
    if (error) throw error
    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path)
    return data.publicUrl
  }

  return { items, loading, error, load, saveItem, deleteItem, uploadImage }
}
