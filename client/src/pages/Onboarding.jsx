import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const FITNESS_LEVELS = [
  { value: 'beginner', label: 'Beginner', desc: 'New to working out' },
  { value: 'intermediate', label: 'Intermediate', desc: '6+ months experience' },
  { value: 'advanced', label: 'Advanced', desc: '2+ years experience' },
]

const GOALS = [
  { value: 'lose_weight', label: 'Lose Weight', icon: '🔥' },
  { value: 'build_muscle', label: 'Build Muscle', icon: '💪' },
  { value: 'stay_fit', label: 'Stay Fit', icon: '🏃' },
  { value: 'increase_strength', label: 'Increase Strength', icon: '🏋️' },
]

export default function Onboarding({ onComplete }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [form, setForm] = useState({ name: '', age: '', fitness_level: '', goal: '' })
  const [error, setError] = useState('')

  async function handleSubmit() {
    setError('')
    try {
      const res = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, age: parseInt(form.age, 10) }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        const msg = body.error || `Could not create profile (HTTP ${res.status})`
        throw new Error(msg)
      }
      const user = await res.json()
      onComplete(user)
      navigate('/dashboard')
    } catch (e) {
      const msg = typeof e?.message === 'string' ? e.message : ''
      const network =
        e instanceof TypeError ||
        /failed to fetch|load failed|network request failed/i.test(msg)
      if (network) {
        setError(
          'Cannot reach the API. In another terminal run: cd server && npm start (port 3001), then try again.',
        )
      } else {
        setError(msg || 'Something went wrong')
      }
    }
  }

  function nextStep() {
    if (step === 1 && (!form.name || !form.age)) {
      setError('Please fill in all fields')
      return
    }
    if (step === 2 && !form.fitness_level) {
      setError('Please select your fitness level')
      return
    }
    setError('')
    if (step === 3) {
      handleSubmit()
      return
    }
    setStep(step + 1)
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Gym Tracker</h1>
          <p className="text-gray-400">Step {step} of 3</p>
          <div className="flex gap-2 justify-center mt-3">
            {[1, 2, 3].map(s => (
              <div
                key={s}
                className={`h-1.5 w-12 rounded-full ${s <= step ? 'bg-indigo-500' : 'bg-gray-700'}`}
              />
            ))}
          </div>
        </div>

        {error && (
          <div className="bg-red-500/20 text-red-400 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Tell us about yourself</h2>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                placeholder="Your name"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Age</label>
              <input
                type="number"
                value={form.age}
                onChange={e => setForm({ ...form, age: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-indigo-500"
                placeholder="Your age"
                min="13"
                max="100"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">What's your fitness level?</h2>
            <div className="space-y-3">
              {FITNESS_LEVELS.map(level => (
                <button
                  key={level.value}
                  onClick={() => setForm({ ...form, fitness_level: level.value })}
                  className={`w-full text-left p-4 rounded-lg border transition ${
                    form.fitness_level === level.value
                      ? 'border-indigo-500 bg-indigo-500/20'
                      : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div className="font-medium">{level.label}</div>
                  <div className="text-sm text-gray-400">{level.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">What's your goal?</h2>
            <div className="grid grid-cols-2 gap-3">
              {GOALS.map(goal => (
                <button
                  key={goal.value}
                  onClick={() => setForm({ ...form, goal: goal.value })}
                  className={`text-left p-4 rounded-lg border transition ${
                    form.goal === goal.value
                      ? 'border-indigo-500 bg-indigo-500/20'
                      : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{goal.icon}</div>
                  <div className="font-medium text-sm">{goal.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          {step > 1 && (
            <button
              onClick={() => setStep(step - 1)}
              className="flex-1 py-3 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition"
            >
              Back
            </button>
          )}
          <button
            onClick={nextStep}
            disabled={step === 3 && !form.goal}
            className="flex-1 py-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 3 ? 'Get Started' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  )
}
