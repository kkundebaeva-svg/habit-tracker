import { useState } from 'react'

const EMOJIS = ['📚', '💪', '🏃', '💧', '🧘', '✍️', '🎯', '🌅', '🥗', '😴']

function AddHabits({ goal, onDone }) {
  const [habits, setHabits] = useState([])
  const [name, setName] = useState('')
  const [emoji, setEmoji] = useState('📚')

  const addHabit = () => {
    if (!name.trim()) return
    setHabits([...habits, { id: Date.now(), name, emoji }])
    setName('')
    setEmoji('📚')
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Добавь привычки ✅</h1>
      <p className="text-gray-500 mb-8">Что будешь делать каждый день?</p>

      <div className="mb-4">
        <div className="flex gap-2 flex-wrap mb-3">
          {EMOJIS.map(e => (
            <button
              key={e}
              onClick={() => setEmoji(e)}
              className={`text-2xl p-2 rounded-xl ${emoji === e ? 'bg-violet-100 ring-2 ring-violet-400' : ''}`}
            >
              {e}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Название привычки..."
            value={name}
            onChange={e => setName(e.target.value)}
            className="flex-1 border border-gray-200 rounded-2xl px-4 py-3 outline-none focus:border-violet-400"
          />
          <button
            onClick={addHabit}
            className="bg-violet-600 text-white px-4 rounded-2xl font-bold"
          >
            +
          </button>
        </div>
      </div>

      <div className="mb-8 flex flex-col gap-3">
        {habits.map(h => (
          <div key={h.id} className="bg-white rounded-2xl px-4 py-3 flex items-center gap-3 shadow-sm">
            <span className="text-2xl">{h.emoji}</span>
            <span className="font-medium text-gray-800">{h.name}</span>
          </div>
        ))}
      </div>

      <button
  onClick={() => {
    if (habits.length > 0) onDone(habits)
  }}
  className="w-full bg-violet-600 text-white font-bold text-lg py-4 rounded-2xl"
>
  Готово →
</button>
    </div>
  )
}

export default AddHabits