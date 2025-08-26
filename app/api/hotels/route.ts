
import { NextRequest } from 'next/server';
import { getClient } from '../../../lib/supabase';
import { MOCK_HOTELS } from '../../../lib/mock';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const dest = (searchParams.get('dest') || '').toLowerCase();
  const maxPrice = Number(searchParams.get('maxPrice') || 0);
  const useSupabase = process.env.USE_SUPABASE === 'true';
  
  if (useSupabase) {
    try {
      const supabase = getClient();
      if (!supabase) throw new Error('Supabase não configurado');
      let query = supabase.from('hotels').select('*');
      if (maxPrice) query = query.lte('pricePerNight', maxPrice);
      const { data, error } = await query;
      if (error) throw error;
      const filtered = (data||[]).filter((h:any)=>{
        const q = dest;
        const matchQ = !q || h.city.toLowerCase().includes(q) || h.name.toLowerCase().includes(q) || h.country.toLowerCase().includes(q);
        return matchQ;
      });
      return Response.json({ hotels: filtered });
    } catch (e:any) {
      console.warn('Erro Supabase, usando mock:', e.message);
    }
  }

  // Fallback MOCK
  const filtered = MOCK_HOTELS.filter(h=>{
    const q = dest;
    const matchesQuery = !q || h.city.toLowerCase().includes(q) || h.name.toLowerCase().includes(q) || h.country.toLowerCase().includes(q);
    const matchesPrice = !maxPrice || h.pricePerNight <= maxPrice;
    return matchesQuery && matchesPrice;
  });
  return Response.json({ hotels: filtered });
}
