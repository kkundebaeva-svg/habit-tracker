import { createClient } from '@supabase/supabase-js'

export const supabase = createClient(
  'https://whmnavzdyzzfudwzmekl.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndobW5hdnpkeXp6ZnVkd3ptZWtsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ5NjMyMjUsImV4cCI6MjA5MDUzOTIyNX0.FOi5BD1dgU0FI4ZJ5gcdcgD1UqQa0YAoNwFQNHQySbQ'
)