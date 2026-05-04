import React, { useState } from 'react';
import { HABITS } from './data';

export function HabitsTab({ state, toggleHabit, logWeight }) {
  const [wi, setWi] = useState('');
  const done = HABITS.filter(h=>state.habits[h.id]).length;
  const pct = Math.round((done/HABITS.length)*100);
  const latest = state.weights[0]?.val;
  const diff = latest ? (latest-69).toFixed(1) : null;

  const handleLog = () => {
    const v = parseFloat(wi);
    if (!v||v<30||v>200){alert('Enter a valid weight.');return;}
    logWeight(v); setWi('');
  };

  return (
    <div className="page fade-in">
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)', marginBottom:4 }}>Daily consistency</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:20 }}>
          HABITS &<br/><span style={{ color:'var(--accent)' }}>WEIGHT</span>
        </div>
      </div>

      {/* Score */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'20px 18px' }}>
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:12 }}>
          <div>
            <div style={{ fontFamily:'Bebas Neue', fontSize:52, lineHeight:1, color: pct===100?'var(--accent)':'var(--text)' }}>{pct}<span style={{ fontSize:24, color:'var(--text-dim)' }}>%</span></div>
            <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginTop:2 }}>Today's habits</div>
          </div>
          <div style={{ textAlign:'right' }}>
            <div style={{ fontFamily:'Bebas Neue', fontSize:36, color:'var(--accent)' }}>{done}<span style={{ fontSize:18, color:'var(--text-dim)' }}>/{HABITS.length}</span></div>
            <div style={{ fontSize:11, color:'var(--text-muted)' }}>complete</div>
          </div>
        </div>
        <div className="prog-track" style={{ height:8 }}>
          <div className="prog-fill" style={{ width:`${pct}%`, background:pct===100?'var(--accent)':'var(--blue-light)' }}/>
        </div>
        {pct===100 && <div style={{ fontSize:13, color:'var(--accent)', marginTop:10, fontWeight:600 }}>🎉 Perfect day! All habits done.</div>}
      </div>

      {/* Habits list */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Tap to check off</div>
        {HABITS.map(h=>{
          const isDone = !!state.habits[h.id];
          return (
            <div key={h.id} onClick={()=>toggleHabit(h.id)} className="list-row" style={{ cursor:'pointer' }}>
              <div className={`check-square${isDone?' done':''}`}>✓</div>
              <span style={{ fontSize:18 }}>{h.icon}</span>
              <span style={{ flex:1, fontSize:14, fontWeight:500, color:isDone?'var(--text-muted)':'var(--text)', textDecoration:isDone?'line-through':'none', transition:'all 0.15s' }}>{h.label}</span>
            </div>
          );
        })}
      </div>

      {/* Weight */}
      <div style={{ margin:'0 20px 20px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Weight log</div>

        {latest && (
          <div style={{ display:'flex', gap:16, alignItems:'center', marginBottom:16, paddingBottom:16, borderBottom:'1px solid var(--border2)' }}>
            <div>
              <div style={{ fontSize:10, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:1, fontWeight:700 }}>Start</div>
              <div style={{ fontFamily:'Bebas Neue', fontSize:28 }}>69.0 kg</div>
            </div>
            <div style={{ color:'var(--text-muted)', fontSize:20 }}>→</div>
            <div>
              <div style={{ fontSize:10, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:1, fontWeight:700 }}>Now</div>
              <div style={{ fontFamily:'Bebas Neue', fontSize:28, color:'var(--accent)' }}>{latest.toFixed(1)} kg</div>
            </div>
            {diff!==null && (
              <div>
                <div style={{ fontSize:10, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:1, fontWeight:700 }}>Change</div>
                <div style={{ fontFamily:'Bebas Neue', fontSize:28, color:+diff<0?'var(--green)':+diff>0?'var(--red)':'var(--text-dim)' }}>
                  {+diff>0?'+':''}{diff} kg
                </div>
              </div>
            )}
          </div>
        )}

        <div style={{ fontSize:12, color:'var(--text-dim)', marginBottom:10 }}>Weigh in Monday mornings — before eating, same conditions.</div>
        <div style={{ display:'flex', gap:8, marginBottom:16 }}>
          <input className="input" type="number" step="0.1" min="30" max="200" placeholder="e.g. 68.8 kg" value={wi} onChange={e=>setWi(e.target.value)} onKeyDown={e=>e.key==='Enter'&&handleLog()} style={{ flex:1 }}/>
          <button className="btn btn-accent" onClick={handleLog} style={{ flexShrink:0 }}>Log</button>
        </div>

        {state.weights.slice(0,8).map((w,i)=>{
          const prev = state.weights[i+1];
          const d = prev?(w.val-prev.val).toFixed(1):null;
          return (
            <div key={i} style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'9px 0', borderBottom:'1px solid var(--border2)', fontSize:13 }}>
              <span style={{ color:'var(--text-dim)', fontFamily:'JetBrains Mono' }}>{w.date}</span>
              <div style={{ display:'flex', gap:10, alignItems:'center' }}>
                {d!==null && <span style={{ fontSize:11, fontFamily:'JetBrains Mono', color:+d<0?'var(--green)':+d>0?'var(--red)':'var(--text-dim)' }}>{+d>0?'+':''}{d}kg</span>}
                <span style={{ fontWeight:600, fontFamily:'JetBrains Mono' }}>{w.val.toFixed(1)} kg</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
