
'use client';
import { useEffect, useMemo, useState } from 'react';
import Logo from '../components/Logo';
import HotelCard from '../components/HotelCard';
import { Hotel } from '../types';

export default function Page(){
  const [destination,setDestination]=useState('');
  const [checkIn,setCheckIn]=useState('');
  const [checkOut,setCheckOut]=useState('');
  const [maxPrice,setMaxPrice]=useState(1000);
  const [hotels,setHotels]=useState<Hotel[]>([]);
  const [loading,setLoading]=useState(false);
  const [sortBy,setSortBy]=useState<'recommended'|'price-asc'|'price-desc'|'rating-desc'>('recommended');

  async function fetchHotels(){
    setLoading(true);
    const usp = new URLSearchParams();
    if(destination) usp.set('dest', destination);
    if(maxPrice) usp.set('maxPrice', String(maxPrice));
    const res = await fetch('/api/hotels?'+usp.toString(), { cache: 'no-store' });
    const data = await res.json();
    setHotels(data.hotels ?? []);
    setLoading(false);
  }

  useEffect(()=>{ fetchHotels(); },[]);

  const filtered = useMemo(()=>{
    const arr=[...hotels];
    arr.sort((a,b)=>{
      if(sortBy==='price-asc') return a.pricePerNight-b.pricePerNight;
      if(sortBy==='price-desc') return b.pricePerNight-a.pricePerNight;
      if(sortBy==='rating-desc') return b.rating-a.rating;
      return b.reviews-a.reviews;
    });
    return arr;
  },[hotels,sortBy]);

  return (
    <div>
      <header className="header">
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:12}}>
          <div className="brand"><Logo size={24}/> <span>DreamStay</span> <span className="badge">Beta</span></div>
          <div style={{minWidth:260}} />
        </div>
      </header>

      <div className="container" style={{marginTop:16}}>
        <div className="searchbar">
          <input className="input" placeholder="Destino (ex.: Paris, Rio, Tóquio)" value={destination} onChange={e=>setDestination(e.target.value)}/>
          <input className="input" type="date" value={checkIn} onChange={e=>setCheckIn(e.target.value)}/>
          <input className="input" type="date" value={checkOut} onChange={e=>setCheckOut(e.target.value)}/>
          <button className="button" onClick={fetchHotels} disabled={loading}>{loading?'Buscando…':'Buscar'}</button>
        </div>

        <div className="grid">
          <aside className="sidebar card">
            <div className="section">
              <label>Preço máximo: </label>
              <input className="input" type="range" min={200} max={1000} step={10} value={maxPrice} onChange={e=>setMaxPrice(parseInt(e.target.value))}/>
              <div style={{fontWeight:700}}>R$ {maxPrice.toLocaleString('pt-BR')}</div>
            </div>
            <div className="section">
              <label>Ordenar por</label>
              <select className="input" value={sortBy} onChange={e=>setSortBy(e.target.value as any)}>
                <option value="recommended">Recomendado</option>
                <option value="price-asc">Preço (menor → maior)</option>
                <option value="price-desc">Preço (maior → menor)</option>
                <option value="rating-desc">Avaliação</option>
              </select>
            </div>
            <div className="section" style={{fontSize:12,color:'#6b7280'}}>Dica: ative Supabase nas variáveis para dados reais.</div>
          </aside>

          <section>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <div style={{color:'#6b7280'}}>{filtered.length} acomodação(ões) encontradas</div>
            </div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))', gap:16}}>
              {filtered.map(h => <HotelCard key={h.id} h={h} />)}
            </div>
          </section>
        </div>

        <footer className="footer">
          <div className="container" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',gap:16}}>
            <div><div className="brand"><Logo size={20}/><span>DreamStay</span></div><div style={{color:'#6b7280',marginTop:6}}>Template inspirado no Booking para validar sua ideia.</div></div>
            <div><div style={{fontWeight:700,marginBottom:6}}>Descobrir</div><div style={{color:'#6b7280'}}>Ofertas · Destinos populares · Viagens sustentáveis</div></div>
            <div><div style={{fontWeight:700,marginBottom:6}}>Suporte</div><div style={{color:'#6b7280'}}>Central de ajuda · Termos · Contato</div></div>
          </div>
        </footer>
      </div>
    </div>
  );
}
