import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function Progress({ goal, habits, user, onBack }) {
  const [logs, setLogs] = useState([])
  const [streak, setStreak] = useState(0)
  const [maxStreak, setMaxStreak] = useState(0)

  useEffect(() => {
    loadLogs()
  }, [])

  const loadLogs = async () => {
    const { data } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('user_id', user.id)
      .eq('completed', true)
      .order('log_date', { ascending: false })
    setLogs(data || [])
    calculateStreaks(data || [])
  }

  const calculateStreaks = (data) => {
    const uniqueDays = [...new Set(data.map(l => l.log_date))].sort().reverse()
    if (uniqueDays.length === 0) return
    let current = 0
    let max = 0
    let temp = 0
    let checkDate = new Date()
    for (let i = 0; i < uniqueDays.length; i++) {
      const dateStr = checkDate.toISOString().split('T')[0]
      if (uniqueDays.includes(dateStr)) {
        temp++
        if (i === 0) current = temp
        checkDate.setDate(checkDate.getDate() - 1)
      } else {
        if (temp > max) max = temp
        temp = 0
        checkDate.setDate(checkDate.getDate() - 1)
      }
    }
    if (temp > max) max = temp
    setStreak(current)
    setMaxStreak(max)
  }

  const startDate = new Date(goal?.start_date)
  const totalDays = goal?.duration_days || 30
  const daysPassed = Math.floor((Date.now() - startDate) / (1000 * 60 * 60 * 24)) + 1
  const uniqueDays = [...new Set(logs.map(l => l.log_date))].length
  const percent = Math.round((uniqueDays / daysPassed) * 100)

  const days = []
  for (let i = 0; i < totalDays; i++) {
    const d = new Date(startDate)
    d.setDate(d.getDate() + i)
    const dateStr = d.toISOString().split('T')[0]
    const isCompleted = logs.some(l => l.log_date === dateStr)
    const isPast = d <= new Date()
    days.push({ dateStr, isCompleted, isPast })
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="flex items-center gap-3 mb-6">
        <button onClick={onBack} className="text-2xl">←</button>
        <h1 className="text-xl font-bold text-gray-800">Прогресс</h1>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
          <p className="text-3xl font-bold text-violet-600">{streak}</p>
          <p className="text-gray-500 text-sm">🔥 Streak</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
          <p className="text-3xl font-bold text-violet-600">{maxStreak}</p>
          <p className="text-gray-500 text-sm">⭐ Макс. streak</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
          <p className="text-3xl font-bold text-violet-600">{uniqueDays}</p>
          <p className="text-gray-500 text-sm">✅ Успешных дней</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
          <p className="text-3xl font-bold text-violet-600">{percent}%</p>
          <p className="text-gray-500 text-sm">📈 Выполнение</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm mb-6">
        <h2 className="font-bold text-gray-800 mb-3">Календарь</h2>
        <div className="flex flex-wrap gap-2">
          {days.map((day, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-medium ${
                day.isCompleted
                  ? 'bg-violet-600 text-white'
                  : day.isPast
                  ? 'bg-red-100 text-red-400'
                  : 'bg-gray-100 text-gray-400'
              }`}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm">
        <h2 className="font-bold text-gray-800 mb-3">Привычки</h2>
        {habits.map(h => {
          const count = logs.filter(l => l.habit_id === h.id).length
          const pct = Math.round((count / daysPassed) * 100)
          return (
            <div key={h.id} className="flex items-center gap-3 mb-3">
              <span className="text-xl">{h.emoji}</span>
              <div className="flex-1">
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700">{h.title}</span>
                  <span className="text-sm text-gray-500">{pct}%</span>
                </div>
                <div className="bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-violet-600 rounded-full h-2"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Progress