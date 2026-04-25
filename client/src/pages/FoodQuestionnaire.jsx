import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const DIET_TYPES = [
  { value: 'omnivore', label: 'Omnivore', icon: '🍖' },
  { value: 'vegetarian', label: 'Vegetarian', icon: '🥦' },
  { value: 'vegan', label: 'Vegan', icon: '🌱' },
  { value: 'pescatarian', label: 'Pescatarian', icon: '🐟' },
  { value: 'keto', label: 'Keto', icon: '🥑' },
  { value: 'paleo', label: 'Paleo', icon: '🍗' },
]

const COMMON_ALLERGIES = [
  'Peanuts', 'Tree nuts', 'Dairy', 'Eggs', 'Soy', 'Wheat/Gluten', 'Shellfish', 'Fish',
]

export default function FoodQuestionnaire({ user }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    diet_type: '',
    allergies: [],
    daily_calories: '2000',
    meals_per_day: '3',
    foods_to_avoid: '',
    foods_enjoyed: '',
  })

  useEffect(() => {
    fetch(`/api/food-profile/${user.id}`)
      .then(res => (res.ok ? res.json() : null))
      .then(data => {
        if (data) {
          setForm({
            diet_type: data.diet_type,
            allergies: data.allergies || [],
            daily_calories: String(data.daily_calories),
            meals_per_day: String(data.meals_per_day),
            foods_to_avoid: data.foods_to_avoid || '',
            foods_enjoyed: data.foods_enjoyed || '',
          })
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user.id])

  function toggleAllergy(name) {
    setForm(f => ({
      ...f,
      allergies: f.allergies.includes(name)
        ? f.allergies.filter(a => a !== name)
        : [...f.allergies, name],
    }))
  }

  async function handleSubmit() {
    setSubmitting(true)
    setError('')
    try {
      const res = await fetch(`/api/food-profile/${user.id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diet_type: form.diet_type,
          allergies: form.allergies,
          daily_calories: parseInt(form.daily_calories, 10),
          meals_per_day: parseInt(form.meals_per_day, 10),
          foods_to_avoid: form.foods_to_avoid,
          foods_enjoyed: form.foods_enjoyed,
        }),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body.error || 'Failed to save food profile')
      }
      navigate('/dashboard')
    } catch (e) {
      setError(e.message)
    } finally {
      setSubmitting(false)
    }
  }

  function nextStep() {
    setError('')
    if (step === 1 && !form.diet_type) {
      setError('Please choose a diet type')
      return
    }
    if (step === 3) {
      const cal = parseInt(form.daily_calories, 10)
      const meals = parseInt(form.meals_per_day, 10)
      if (!cal || cal < 800 || cal > 6000) {
        setError('Daily calories must be between 800 and 6000')
        return
      }
      if (!meals || meals < 1 || meals > 8) {
        setError('Meals per day must be between 1 and 8')
        return
      }
    }
    if (step === 4) {
      handleSubmit()
      return
    }
    setStep(step + 1)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Food Profile</h1>
          <p className="text-gray-400">Step {step} of 4</p>
          <div className="flex gap-2 justify-center mt-3">
            {[1, 2, 3, 4].map(s => (
              <div
                key={s}
                className={`h-1.5 w-12 rounded-full ${s <= step ? 'bg-emerald-500' : 'bg-gray-700'}`}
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
            <h2 className="text-xl font-semibold">What's your diet style?</h2>
            <div className="grid grid-cols-2 gap-3">
              {DIET_TYPES.map(diet => (
                <button
                  key={diet.value}
                  onClick={() => setForm({ ...form, diet_type: diet.value })}
                  className={`text-left p-4 rounded-lg border transition ${
                    form.diet_type === diet.value
                      ? 'border-emerald-500 bg-emerald-500/20'
                      : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                  }`}
                >
                  <div className="text-2xl mb-1">{diet.icon}</div>
                  <div className="font-medium text-sm">{diet.label}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Any allergies?</h2>
            <p className="text-sm text-gray-400">Tap any that apply. Skip if none.</p>
            <div className="flex flex-wrap gap-2">
              {COMMON_ALLERGIES.map(name => {
                const selected = form.allergies.includes(name)
                return (
                  <button
                    key={name}
                    onClick={() => toggleAllergy(name)}
                    className={`px-3 py-2 rounded-full border text-sm transition ${
                      selected
                        ? 'border-emerald-500 bg-emerald-500/20 text-emerald-300'
                        : 'border-gray-700 bg-gray-800 hover:border-gray-600'
                    }`}
                  >
                    {name}
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Daily targets</h2>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Daily calories</label>
              <input
                type="number"
                value={form.daily_calories}
                onChange={e => setForm({ ...form, daily_calories: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                min="800"
                max="6000"
                step="50"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Meals per day</label>
              <input
                type="number"
                value={form.meals_per_day}
                onChange={e => setForm({ ...form, meals_per_day: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                min="1"
                max="8"
              />
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Food preferences</h2>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Foods to avoid</label>
              <textarea
                value={form.foods_to_avoid}
                onChange={e => setForm({ ...form, foods_to_avoid: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                placeholder="e.g. mushrooms, cilantro"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1">Foods you enjoy</label>
              <textarea
                value={form.foods_enjoyed}
                onChange={e => setForm({ ...form, foods_enjoyed: e.target.value })}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500"
                placeholder="e.g. salmon, oats, berries"
                rows={3}
              />
            </div>
          </div>
        )}

        <div className="flex gap-3 mt-6">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              disabled={submitting}
              className="flex-1 py-3 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition disabled:opacity-50"
            >
              Back
            </button>
          ) : (
            <button
              onClick={() => navigate('/dashboard')}
              className="flex-1 py-3 rounded-lg border border-gray-700 text-gray-300 hover:bg-gray-800 transition"
            >
              Cancel
            </button>
          )}
          <button
            onClick={nextStep}
            disabled={submitting}
            className="flex-1 py-3 rounded-lg bg-emerald-600 hover:bg-emerald-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {step === 4 ? (submitting ? 'Saving...' : 'Save Profile') : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  )
}
