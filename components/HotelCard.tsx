
'use client';
import { Hotel } from '../types';

export default function HotelCard({ h }: { h: Hotel }){
  return (
    <div className="card">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={h.image} alt={h.name} loading="lazy" />
      <div className="content">
        <div className="flex" style={{justifyContent:'space-between'}}>
          <div>
            <div style={{fontWeight:700,color:'#6d28d9'}}>{h.name}</div>
            <div style={{fontSize:14,color:'#6b7280'}}>{h.city}, {h.country}</div>
          </div>
          <div className="flex" style={{background:'#fde7f3',color:'#be185d',padding:'4px 8px',borderRadius:8}}>
            ⭐ {h.rating.toFixed(1)}
          </div>
        </div>
        <div className="tags" style={{marginTop:8}}>
          {h.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>
        <div className="flex" style={{justifyContent:'space-between', marginTop:8}}>
          <div>
            <div style={{fontSize:12,color:'#6b7280'}}>Preço por noite</div>
            <div className="price">R$ {h.pricePerNight.toLocaleString('pt-BR')}</div>
          </div>
          <button className="button">Reservar</button>
        </div>
      </div>
    </div>
  );
}
