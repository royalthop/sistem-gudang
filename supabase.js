const { createClient } = require('@supabase/supabase-js')
require('dotenv').config()

const supabaseUrl = process.env.SUPABASE_URL
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('❌ Supabase credentials tidak ditemukan di file .env')
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

console.log('✅ Konfigurasi Supabase siap')

module.exports = { supabase }