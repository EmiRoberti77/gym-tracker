import { useState, useEffect } from 'react'
import WorkoutPlan from '../components/WorkoutPlan'
import LogWorkout from '../components/LogWorkout'
import Stats from '../components/Stats'
import FoodProfileCard from '../components/FoodProfileCard'

export default function Dashboard({ user, setUser }) {
  const [plan, setPlan] = useState(null)
  const [activeDay, setActiveDay] = useState(1)
  const [view, setView] = useState('plan')
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch(`/api/workouts/generate/${user.id}`, { method: 'POST' }).then(r => r.json()),
      fetch(`/api/logs/stats/${user.id}`).then(r => r.json()),
    ]).then(([planData, statsData]) => {
      setPlan(planData)
      setStats(statsData)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [user.id])

  function refreshStats() {
    fetch(`/api/logs/stats/${user.id}`).then(r => r.json()).then(setStats)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Generating your plan...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="border-b border-gray-800 px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Gym Tracker</h1>
            <p className="text-sm text-gray-400">Welcome, {user.name}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-gray-400 capitalize">
              {user.fitness_level} · {user.goal.replace('_', ' ')}
            </span>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-4">
        <Stats stats={stats} />

        <FoodProfileCard userId={user.id} />

        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setView('plan')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              view === 'plan' ? 'bg-indigo-600' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            Workout Plan
          </button>
          <button
            onClick={() => setView('log')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
              view === 'log' ? 'bg-indigo-600' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            Log Workout
          </button>
        </div>

        {plan && view === 'plan' && (
          <WorkoutPlan plan={plan} activeDay={activeDay} setActiveDay={setActiveDay} />
        )}

        {plan && view === 'log' && (
          <LogWorkout
            plan={plan}
            user={user}
            activeDay={activeDay}
            setActiveDay={setActiveDay}
            onLogged={refreshStats}
          />
        )}
      </div>
    </div>
  )
}
