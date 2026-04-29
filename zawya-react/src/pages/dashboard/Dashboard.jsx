import { Routes, Route, Navigate } from 'react-router-dom'
import { Sidebar } from '../../components/layout/Sidebar'
import Library from './Library'
import AddEdit from './AddEdit'
import Stats from './Stats'
import AdminBuilder from './AdminBuilder'
import '../../styles/admin.css'

export default function Dashboard() {
  return (
    <div className="admin-layout" style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main className="admin-main" id="adminMain" style={{ flex: 1, overflow: 'auto' }}>
        <Routes>
          <Route index element={<Navigate to="library" replace />} />
          <Route path="library" element={<Library />} />
          <Route path="add"     element={<AddEdit />} />
          <Route path="edit/:id" element={<AddEdit />} />
          <Route path="builder" element={<AdminBuilder />} />
          <Route path="stats"   element={<Stats />} />
        </Routes>
      </main>
    </div>
  )
}
