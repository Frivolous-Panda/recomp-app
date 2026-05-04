import React from 'react';
import { GROCERY_ITEMS } from './data';
const CATS = [
  { key:'proteins', label:'🥩 Proteins' },
  { key:'vegs',     label:'🥦 Vegetables & Carbs' },
  { key:'pantry',   label:'🫙 Pantry & Fats' },
];
export default function GroceryTab({ state, setGroceryState, resetGrocery }) {
  const allItems = Object.values(GROCERY_ITEMS).flat();
  const allStates = Object.values(state.groceryState).flat();
  const total = allItems.reduce((a,i)=>a+i.price,0);
  const bought = allStates.filter(s=>s==='have').length;
  const need = allStates.filter(s=>s==='need').length;
  const spentCost = allItems.filter((_,i)=>allStates[i]==='have').reduce((a,item)=>a+item.price,0);

  return (
    <div className="page fade-in">
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)', marginBottom:4 }}>Coles & Aldi</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:20 }}>
          GROCERY<br/><span style={{ color:'var(--accent)' }}>LIST</span>
        </div>
      </div>

      <div className="stat-strip">
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--accent)' }}>${total.toFixed(0)}</div><div className="stat-lbl">Budget</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--green)' }}>{bought}</div><div className="stat-lbl">Got it</div><div className="stat-sub">${spentCost.toFixed(2)}</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--yellow)' }}>{need}</div><div className="stat-lbl">Need it</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--text-dim)' }}>{allItems.length-bought-need}</div><div className="stat-lbl">Unchecked</div></div>
      </div>

      {CATS.map(({key,label})=>(
        <div key={key} style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>{label}</div>
          {GROCERY_ITEMS[key].map((item,i)=>{
            const s = state.groceryState[key][i]||'';
            const isHave=s==='have', isNeed=s==='need';
            return (
              <div key={i} className="list-row">
                <div style={{ width:10, height:10, borderRadius:'50%', flexShrink:0, marginTop:6, background:isHave?'var(--green)':isNeed?'var(--yellow)':'var(--border)' }}/>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:14, fontWeight:500, color:isHave?'var(--text-muted)':'var(--text)', textDecoration:isHave?'line-through':'none' }}>{item.name}</div>
                  <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:1 }}>{item.store}</div>
                </div>
                <span style={{ fontFamily:'JetBrains Mono', fontSize:13, color:'var(--text-dim)', flexShrink:0, marginRight:8 }}>${item.price.toFixed(2)}</span>
                <div style={{ display:'flex', gap:5, flexShrink:0 }}>
                  <button className={`btn btn-sm${isHave?' btn-accent':''}`} onClick={()=>setGroceryState(key,i,'have')}>{isHave?'✓':'Got it'}</button>
                  <button className="btn btn-sm btn-ghost" onClick={()=>setGroceryState(key,i,'need')} style={isNeed?{borderColor:'var(--yellow)',color:'var(--yellow)'}:{}}>{isNeed?'!':'Need'}</button>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <div style={{ margin:'0 20px 8px' }}>
        <button className="btn btn-full btn-danger" onClick={resetGrocery}>Reset for new week</button>
      </div>
      <div style={{ margin:'0 20px 20px' }}>
        <div className="info-box"><strong>Shopping tip:</strong> Coles first (chicken, eggs, YoPro), then Aldi (oats, paneer, frozen veg, PB). Keeps you under $40.</div>
      </div>
    </div>
  );
}
