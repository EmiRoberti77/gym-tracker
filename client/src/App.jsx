import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import Onboarding from './pages/Onboarding'
import Dashboard from './pages/Dashboard'
import FoodQuestionnaire from './pages/FoodQuestionnaire'

function App() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/users/current')
      .then(res => res.ok ? res.json() : null)
      .then(data => setUser(data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={user ? <Navigate to="/dashboard" /> : <Navigate to="/onboarding" />}
        />
        <Route
          path="/onboarding"
          element={<Onboarding onComplete={setUser} />}
        />
        <Route
          path="/dashboard"
          element={user ? <Dashboard user={user} setUser={setUser} /> : <Navigate to="/onboarding" />}
        />
        <Route
          path="/food"
          element={user ? <FoodQuestionnaire user={user} /> : <Navigate to="/onboarding" />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
