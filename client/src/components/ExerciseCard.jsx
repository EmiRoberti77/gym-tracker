import { useState, useEffect } from 'react'

export default function ExerciseCard({ exercise }) {
  const [imageUrl, setImageUrl] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch(`/api/exercises/search/${encodeURIComponent(exercise.exercise_name)}`)
      .then(r => r.json())
      .then(data => {
        if (!cancelled && Array.isArray(data) && data.length > 0 && data[0].gifUrl) {
          setImageUrl(data[0].gifUrl)
        }
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [exercise.exercise_name])

  return (
    <div className="bg-gray-800 rounded-lg p-4 flex gap-4 items-center">
      <div className="w-20 h-20 bg-gray-700 rounded-lg flex-shrink-0 overflow-hidden">
        {imageUrl ? (
          <img src={imageUrl} alt={exercise.exercise_name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-2xl">
            🏋️
          </div>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-medium truncate">{exercise.exercise_name}</h3>
        <div className="flex gap-4 mt-1 text-sm text-gray-400">
          <span>{exercise.sets} sets</span>
          <span>{exercise.reps} reps</span>
          <span>{exercise.rest_seconds}s rest</span>
        </div>
      </div>
    </div>
  )
}
