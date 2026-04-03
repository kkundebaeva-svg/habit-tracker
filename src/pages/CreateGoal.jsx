import { useState } from 'react'

function CreateGoal({ onNext }) {
  const [title, setTitle] = useState('')
  const [duration, setDuration] = useState('30')

  const handleNext = () => {
    if (!title.trim()) return
    onNext({ title, duration: parseInt(duration), startDate: new Date().toISOString() })
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-10">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Создай цель 🎯</h1>
      <p className="text-gray-500 mb-8">Что ты хочешь достичь?</p>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Название цели</label>
        <input
          type="text"
          placeholder="например: Сдать IELTS, Спорт 90 дней..."
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="w-full border border-gray-200 rounded-2xl px-4 py-3 text-gray-800 outline-none focus:border-violet-400"
        />
      </div>

      <div className="mb-10">
        <label className="block text-sm font-medium text-gray-700 mb-3">Срок цели</label>
        <div className="grid grid-cols-2 gap-3">
          {['30', '90', '180', '365'].map(d => (
            <button
              key={d}
              onClick={() => setDuration(d)}
              className={`py-3 rounded-2xl font-medium border-2 transition-all ${
                duration === d
                  ? 'bg-violet-600 text-white border-violet-600'
                  : 'bg-white text-gray-700 border-gray-200'
              }`}
            >
              {d} дней
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleNext}
        disabled={!title.trim()}
        className="w-full bg-violet-600 text-white font-bold text-lg py-4 rounded-2xl disabled:opacity-40"
      >
        Продолжить →
      </button>
    </div>
  )
}

export default CreateGoal