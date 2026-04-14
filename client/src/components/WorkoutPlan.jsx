import { useState, useEffect } from 'react'
import ExerciseCard from './ExerciseCard'

export default function WorkoutPlan({ plan, activeDay, setActiveDay }) {
  const days = [...new Set(plan.exercises.map(e => e.day_number))].sort()
  const dayExercises = plan.exercises.filter(e => e.day_number === activeDay)

  return (
    <div>
      <div className="mb-4">
        <h2 className="text-lg font-semibold">{plan.name}</h2>
        <p className="text-sm text-gray-400">{plan.description} · {plan.days_per_week} days/week</p>
      </div>

      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {days.map(day => (
          <button
            key={day}
            onClick={() => setActiveDay(day)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${
              activeDay === day ? 'bg-indigo-600' : 'bg-gray-800 hover:bg-gray-700'
            }`}
          >
            Day {day}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {dayExercises.map(exercise => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>
    </div>
  )
}
