export default function Stats({ stats }) {
  if (!stats) return null

  return (
    <div className="grid grid-cols-3 gap-4 mb-6">
      <div className="bg-gray-800 rounded-lg p-4 text-center">
        <div className="text-3xl font-bold text-indigo-400">{stats.current_streak}</div>
        <div className="text-sm text-gray-400 mt-1">Day Streak</div>
      </div>
      <div className="bg-gray-800 rounded-lg p-4 text-center">
        <div className="text-3xl font-bold text-green-400">{stats.total_workout_days}</div>
        <div className="text-sm text-gray-400 mt-1">Workout Days</div>
      </div>
      <div className="bg-gray-800 rounded-lg p-4 text-center">
        <div className="text-3xl font-bold text-orange-400">{stats.total_exercises_logged}</div>
        <div className="text-sm text-gray-400 mt-1">Exercises Logged</div>
      </div>
    </div>
  )
}
