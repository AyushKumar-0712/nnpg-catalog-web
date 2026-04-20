import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://pucupaiwvifvuazsqhpg.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InB1Y3VwYWl3dmlmdnVhenNxaHBnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzM5MDM3NDIsImV4cCI6MjA4OTQ3OTc0Mn0.OcJPgYGcOj9TpUUAyLUSj7DIUS0DL11BEwMwRq3CiFk'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
