import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const DIET_LABELS = {
  omnivore: 'Omnivore',
  vegetarian: 'Vegetarian',
  vegan: 'Vegan',
  pescatarian: 'Pescatarian',
  keto: 'Keto',
  paleo: 'Paleo',
}

export default function FoodProfileCard({ userId }) {
  const navigate = useNavigate()
  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/food-profile/${userId}`)
      .then(res => (res.ok ? res.json() : null))
      .then(setProfile)
      .catch(() => setProfile(null))
      .finally(() => setLoading(false))
  }, [userId])

  if (loading) return null

  if (!profile) {
    return (
      <div className="bg-gray-800 rounded-lg p-4 mb-6 flex items-center justify-between">
        <div>
          <div className="font-medium">Food profile</div>
          <div className="text-sm text-gray-400">Tell us about your diet to personalize your plan.</div>
        </div>
        <button
          onClick={() => navigate('/food')}
          className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-sm font-medium transition"
        >
          Set up
        </button>
      </div>
    )
  }

  const allergies = profile.allergies?.length ? profile.allergies.join(', ') : 'None'

  return (
    <div className="bg-gray-800 rounded-lg p-4 mb-6">
      <div className="flex items-start justify-between mb-3">
        <div>
          <div className="font-medium">Food profile</div>
          <div className="text-sm text-gray-400">{DIET_LABELS[profile.diet_type] || profile.diet_type}</div>
        </div>
        <button
          onClick={() => navigate('/food')}
          className="px-3 py-1.5 rounded-lg border border-gray-700 hover:bg-gray-700 text-xs font-medium transition"
        >
          Edit
        </button>
      </div>
      <div className="grid grid-cols-3 gap-3 text-center">
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="text-xl font-bold text-emerald-400">{profile.daily_calories}</div>
          <div className="text-xs text-gray-400 mt-1">Daily kcal</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="text-xl font-bold text-emerald-400">{profile.meals_per_day}</div>
          <div className="text-xs text-gray-400 mt-1">Meals/day</div>
        </div>
        <div className="bg-gray-900/50 rounded-lg p-3">
          <div className="text-xs text-gray-400 mb-1">Allergies</div>
          <div className="text-xs text-gray-200 truncate" title={allergies}>{allergies}</div>
        </div>
      </div>
    </div>
  )
}
