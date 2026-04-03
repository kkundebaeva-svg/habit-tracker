function Welcome({ onStart }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-violet-500 to-purple-700 flex flex-col items-center justify-center px-6 text-white">
      <div className="text-7xl mb-6">🎯</div>
      <h1 className="text-3xl font-bold text-center mb-3">
        Habit Tracker
      </h1>
      <p className="text-center text-purple-100 text-lg mb-12">
        Ставь цели, отмечай привычки каждый день и следи за своим прогрессом
      </p>

      <div className="flex flex-col gap-4 w-full max-w-xs mb-12">
        <div className="flex items-center gap-3 bg-white/20 rounded-2xl px-4 py-3">
          <span className="text-2xl">✅</span>
          <span>Ежедневные галочки</span>
        </div>
        <div className="flex items-center gap-3 bg-white/20 rounded-2xl px-4 py-3">
          <span className="text-2xl">🔥</span>
          <span>Streak — не прерывай цепочку</span>
        </div>
        <div className="flex items-center gap-3 bg-white/20 rounded-2xl px-4 py-3">
          <span className="text-2xl">📈</span>
          <span>Прогресс по цели</span>
        </div>
      </div>

      <button
        onClick={onStart}
        className="w-full max-w-xs bg-white text-purple-700 font-bold text-lg py-4 rounded-2xl shadow-lg"
      >
        Начать →
      </button>
    </div>
  )
}

export default Welcome