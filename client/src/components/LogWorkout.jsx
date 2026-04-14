import { useState } from 'react'

export default function LogWorkout({ plan, user, activeDay, setActiveDay, onLogged }) {
  const days = [...new Set(plan.exercises.map(e => e.day_number))].sort()
  const dayExercises = plan.exercises.filter(e => e.day_number === activeDay)
  const [logging, setLogging] = useState(null)
  const [logForm, setLogForm] = useState({ sets_completed: '', reps_completed: '', weight: '', notes: '' })
  const [success, setSuccess] = useState('')

  async function handleLog(exerciseId) {
    setSuccess('')
    const res = await fetch('/api/logs', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        user_id: user.id,
        plan_id: plan.id,
        plan_exercise_id: exerciseId,
        sets_completed: parseInt(logForm.sets_completed),
        reps_completed: logForm.reps_completed,
        weight: logForm.weight ? parseFloat(logForm.weight) : null,
        notes: logForm.notes || null,
      }),
    })
    if (res.ok) {
      setSuccess('Logged!')
      setLogging(null)
      setLogForm({ sets_completed: '', reps_completed: '', weight: '', notes: '' })
      onLogged()
      setTimeout(() => setSuccess(''), 2000)
    }
  }

  return (
    <div>
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {days.map(day => (
          <button
            key={day}
            onClick={() => { setActiveDay(day); setLogging(null) }}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeDay === day ? 'bg-indigo-600' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            Day {day}
          </button>
        ))}
      </div>

      {success && (
        <div className="bg-green-500/20 text-green-400 p-3 rounded-lg mb-4 text-sm">
          {success}
        </div>
      )}

      <div className="space-y-3">
        {dayExercises.map(exercise => (
          <div key={exercise.id} className="bg-gray-800 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-medium">{exercise.exercise_name}</h3>
                <p className="text-sm text-gray-400">{exercise.sets} sets × {exercise.reps} reps</p>
              </div>
              <button
                onClick={() => {
                  setLogging(logging === exercise.id ? null : exercise.id)
                  setLogForm({
                    sets_completed: String(exercise.sets),
                    reps_completed: exercise.reps,
                    weight: '',
                    notes: '',
                  })
                }}
                className={`px-3 py-1.5 rounded text-sm font-medium transition ${
                  logging === exercise.id ? 'bg-gray-700' : 'bg-indigo-600 hover:bg-indigo-700'
                }`}
              >
                {logging === exercise.id ? 'Cancel' : 'Log'}
              </button>
            </div>

            {logging === exercise.id && (
              <div className="mt-3 pt-3 border-t border-gray-700 space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Sets Completed</label>
                    <input
                      type="number"
                      value={logForm.sets_completed}
                      onChange={e => setLogForm({ ...logForm, sets_completed: e.target.value })}
                      className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Reps Completed</label>
                    <input
                      type="text"
                      value={logForm.reps_completed}
                      onChange={e => setLogForm({ ...logForm, reps_completed: e.target.value })}
                      className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Weight (kg)</label>
                    <input
                      type="number"
                      value={logForm.weight}
                      onChange={e => setLogForm({ ...logForm, weight: e.target.value })}
                      className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                      placeholder="Optional"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1">Notes</label>
                    <input
                      type="text"
                      value={logForm.notes}
                      onChange={e => setLogForm({ ...logForm, notes: e.target.value })}
                      className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-indigo-500"
                      placeholder="Optional"
                    />
                  </div>
                </div>
                <button
                  onClick={() => handleLog(exercise.id)}
                  disabled={!logForm.sets_completed || !logForm.reps_completed}
                  className="w-full py-2 rounded bg-green-600 hover:bg-green-700 transition text-sm font-medium disabled:opacity-50"
                >
                  Save Log
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
