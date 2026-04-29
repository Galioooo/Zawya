import { useState, useCallback } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'

import { Navbar } from './components/layout/Navbar'
import { ModeModal } from './components/ui/ModeModal'
import { ExploreModal } from './components/ui/ExploreModal'
import { Toast } from './components/ui/Toast'
import { useToast } from './hooks/useToast'
import { ProtectedRoute } from './features/auth/ProtectedRoute'

import Landing from './pages/Landing'
import Categories from './pages/Categories'
import Cards from './pages/Cards'
import Builder from './pages/Builder'
import Search from './pages/Search'
import Login from './pages/Login'
import Dashboard from './pages/dashboard/Dashboard'

export default function App() {
  const navigate = useNavigate()
  const { toast, copyText } = useToast()

  const [modeModalOpen, setModeModalOpen] = useState(false)
  const [exploreModalOpen, setExploreModalOpen] = useState(false)

  const handleModeSelect = useCallback((mode) => {
    navigate(`/builder/${mode}`)
  }, [navigate])

  const handleExploreSelect = useCallback((mode) => {
    navigate(`/library/${mode}`)
  }, [navigate])

  return (
    <>
      {/* Mouse glow */}
      <div className="mouse-glow" id="mouseGlow" />

      {/* Navbar — always visible */}
      <Navbar
        onStartNow={() => setModeModalOpen(true)}
        onExplore={() => setExploreModalOpen(true)}
      />

      {/* Modals */}
      <ModeModal
        open={modeModalOpen}
        onClose={() => setModeModalOpen(false)}
        onSelect={handleModeSelect}
      />
      <ExploreModal
        open={exploreModalOpen}
        onClose={() => setExploreModalOpen(false)}
        onSelect={handleExploreSelect}
      />

      {/* Toast */}
      <Toast message={toast} />

      {/* Pages */}
      <Routes>
        <Route path="/" element={<Landing onStartNow={() => setModeModalOpen(true)} onExplore={() => setExploreModalOpen(true)} copyText={copyText} />} />
        <Route path="/library/:mode" element={<Categories copyText={copyText} />} />
        <Route path="/library/:mode/:category" element={<Cards copyText={copyText} />} />
        <Route path="/builder/:mode" element={<Builder copyText={copyText} />} />
        <Route path="/search" element={<Search copyText={copyText} />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/dashboard/*"
          element={
            <ProtectedRoute requireAdmin>
              <Dashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  )
}
