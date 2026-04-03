import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'

function Home({ goal, habits, user, onProgress }) {
  const [logs, setLogs] = useState({})
  const [streak, setStreak] = useState(0)

  const today = new Date().toISOString().split('T')[0]

  useEffect(() => {
    if (habits.length > 0) {
      loadTodayLogs()
      calculateStreak()
    }
  }, [habits])

  const loadTodayLogs = async () => {
    const { data } = await supabase
      .from('habit_logs')
      .select('*')
      .eq('user_id', user.id)
      .eq('log_date', today)

    const logsMap = {}
    data?.forEach(log => {
      logsMap[log.habit_id] = log.completed
    })
    setLogs(logsMap)
  }

  const calculateStreak = async () => {
    const { data } = await supabase
      .from('habit_logs')
      .select('log_date, completed')
      .eq('user_id', user.id)
      .eq('completed', true)
      .order('log_date', { ascending: false })

    if (!data || data.length === 0) return

    const uniqueDays = [...new Set(data.map(l => l.log_date))]
    let count = 0
    let checkDate = new Date()

    for (let i = 0; i < uniqueDays.length; i++) {
      const dateStr = checkDate.toISOString().split('T')[0]
      if (uniqueDays.includes(dateStr)) {
        count++
        checkDate.setDate(checkDate.getDate() - 1)
      } else {
        break
      }
    }
    setStreak(count)
  }

  const toggleHabit = async (habitId) => {
    const isCompleted = !logs[habitId]

    setLogs(prev => ({ ...prev, [habitId]: isCompleted }))

    await supabase
      .from('habit_logs')
      .upsert({
        habit_id: habitId,
        user_id: user.id,
        log_date: today,
        completed: isCompleted
      }, { onConflict: 'habit_id,log_date' })
  }

  const startDate = new Date(goal?.start_date || Date.now())
  const daysPassed = Math.floor((Date.now() - startDate) / (1000 * 60 * 60 * 24)) + 1
  const daysLeft = (goal?.duration_days || 30) - daysPassed
  const completedCount = Object.values(logs).filter(Boolean).length
  const progress = habits.length > 0 ? Math.round((completedCount / habits.length) * 100) : 0

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-8">
      <div className="bg-violet-600 rounded-3xl p-5 text-white mb-6">
        <p className="text-violet-200 text-sm mb-1">Твоя цель</p>
        <h1 className="text-xl font-bold mb-3">{goal?.title}</h1>
        <div className="flex gap-4 text-sm flex-wrap">
          <span>📅 День {daysPassed}</span>
          <span>⏳ Осталось {daysLeft} дн.</span>
          <span>🔥 Streak: {streak}</span>
        </div>
        <div className="mt-3 bg-violet-500 rounded-full h-2">
          <div
            className="bg-white rounded-full h-2 transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-violet-200 text-xs mt-1">{progress}% сегодня</p>
      </div>

      <h2 className="text-lg font-bold text-gray-800 mb-4">Сегодня</h2>

      <div className="flex flex-col gap-3">
        {habits.map(h => (
          <button
            key={h.id}
            onClick={() => toggleHabit(h.id)}
            className={`flex items-center gap-4 p-4 rounded-2xl shadow-sm transition-all ${
              logs[h.id] ? 'bg-violet-600 text-white' : 'bg-white text-gray-800'
            }`}
          >
            <span className="text-2xl">{h.emoji}</span>
            <span className="font-medium flex-1 text-left">{h.title}</span>
            <span className="text-xl">{logs[h.id] ? '✅' : '⭕'}</span>
          </button>
        ))}
      </div>

      {completedCount === habits.length && habits.length > 0 && (
        <div className="mt-6 bg-green-100 rounded-2xl p-4 text-center">
          <p className="text-green-700 font-bold text-lg">🎉 Все привычки выполнены!</p>
          <p className="text-green-600 text-sm">Отличный день!</p>
        </div>
      )}
      <button
  onClick={onProgress}
  className="w-full mt-6 bg-white border-2 border-violet-600 text-violet-600 font-bold text-lg py-4 rounded-2xl"
>
  📈 Прогресс
</button>
    </div>
  )
}

export default Home