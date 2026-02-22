const { supabase } = require('./config/supabase.js')

async function testKoneksi() {
  console.log('🔌 Menghubungi Supabase...')
  
  try {
    const { data, error } = await supabase
      .from('kategori')
      .select('*')
      .limit(5)
    
    if (error) {
      console.error('❌ Gagal terkoneksi:', error.message)
      return
    }
    
    console.log('✅ KONEKSI BERHASIL!')
    console.log('📦 Data kategori:', data)
    
  } catch (err) {
    console.error('❌ Error:', err)
  }
}

testKoneksi()