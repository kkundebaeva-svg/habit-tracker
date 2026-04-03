import { useState, useEffect } from 'react'
import { supabase } from './lib/supabase'
import Welcome from './pages/Welcome'
import CreateGoal from './pages/CreateGoal'
import AddHabits from './pages/AddHabits'
import Home from './pages/Home'
import Progress from './pages/Progress'

function App() {
  const [screen, setScreen] = useState('loading')
  const [user, setUser] = useState(null)
  const [goal, setGoal] = useState(null)
  const [habits, setHabits] = useState([])

  useEffect(() => {
    initUser()
  }, [])

  const initUser = async () => {
  const testTelegramId = '123456789'
  const testName = 'Test User'

  let { data: users } = await supabase
    .from('users')
    .select('*')
    .eq('telegram_id', testTelegramId)
    .limit(1)

  let existingUser = users?.[0]

  if (!existingUser) {
    const { data: newUsers } = await supabase
      .from('users')
      .insert({ telegram_id: testTelegramId, first_name: testName })
      .select()
    existingUser = newUsers?.[0]
  }

  setUser(existingUser)

  const { data: goals } = await supabase
    .from('goals')
    .select('*')
    .eq('user_id', existingUser.id)
    .eq('is_active', true)
    .limit(1)

  const existingGoal = goals?.[0]

  if (existingGoal) {
    setGoal(existingGoal)
    const { data: existingHabits } = await supabase
      .from('habits')
      .select('*')
      .eq('goal_id', existingGoal.id)
      .eq('is_active', true)
    setHabits(existingHabits || [])
    setScreen('home')
  } else {
    setScreen('welcome')
  }
}

  const handleGoalCreated = async (goalData) => {
  if (!user || !user.id) {
    console.error('User not found')
    return
  }
  const { data: newGoals, error } = await supabase
    .from('goals')
    .insert({
      user_id: user.id,
      title: goalData.title,
      duration_days: goalData.duration,
      start_date: new Date().toISOString().split('T')[0],
      is_active: true
    })
    .select()

  if (error) {
    console.error('Error creating goal:', error)
    return
  }
  setGoal(newGoals?.[0])
  setScreen('addHabits')
}

  const handleHabitsAdded = async (habitsData) => {
  if (!goal || !goal.id) {
    console.error('Goal not found')
    return
  }
  const habitsToInsert = habitsData.map(h => ({
    goal_id: goal.id,
    user_id: user.id,
    title: h.name,
    emoji: h.emoji,
    is_active: true
  }))
  const { data: newHabits, error } = await supabase
    .from('habits')
    .insert(habitsToInsert)
    .select()
  
  if (error) {
    console.error('Error inserting habits:', error)
    return
  }
  setHabits(newHabits || [])
  setScreen('home')
}

  if (screen === 'loading') {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-4xl animate-spin">⏳</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {screen === 'welcome' && (
        <Welcome onStart={() => setScreen('createGoal')} />
      )}
      {screen === 'createGoal' && (
        <CreateGoal onNext={handleGoalCreated} />
      )}
      {screen === 'addHabits' && (
        <AddHabits goal={goal} onDone={handleHabitsAdded} />
      )}
      {screen === 'home' && (
  <Home
    goal={goal}
    habits={habits}
    user={user}
    onProgress={() => setScreen('progress')}
  />
)}
{screen === 'progress' && (
  <Progress
    goal={goal}
    habits={habits}
    user={user}
    onBack={() => setScreen('home')}
  />
  )}
  </div>
  )
}

export default App