import React, { useState, useEffect, useRef } from 'react';
import { EXERCISES, DAY_CONFIG, DAYS } from './data';

function Timer() {
  const [phase, setPhase] = useState('work');
  const [secs, setSecs] = useState(40);
  const [running, setRunning] = useState(false);
  const [round, setRound] = useState(1);
  const [exIdx, setExIdx] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    if (!running) return;
    ref.current = setInterval(() => {
      setSecs(s => {
        if (s <= 1) {
          setPhase(p => {
            const next = p==='work'?'rest':'work';
            if (p==='rest') setExIdx(ei => { const n=ei+1; if(n>=EXERCISES.length){setRound(r=>r+1);return 0;} return n; });
            return next;
          });
          return phase==='work'?20:40;
        }
        return s-1;
      });
    }, 1000);
    return () => clearInterval(ref.current);
  }, [running, phase]);

  const reset = () => { clearInterval(ref.current); setRunning(false); setPhase('work'); setSecs(40); setRound(1); setExIdx(0); };
  const isWork = phase==='work';
  const col = isWork?'var(--red)':'var(--accent)';
  const pct = isWork?((40-secs)/40)*100:((20-secs)/20)*100;

  return (
    <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'24px 18px', textAlign:'center' }}>
      <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:4 }}>Round {round} · Exercise {exIdx+1}/{EXERCISES.length}</div>
      <div style={{ fontFamily:'Bebas Neue', fontSize:90, lineHeight:1, color:col, letterSpacing:2, margin:'8px 0' }}>{String(secs).padStart(2,'0')}</div>
      <div style={{ fontWeight:700, fontSize:18, color:col, marginBottom:2 }}>{isWork?'WORK':'REST'}</div>
      <div style={{ fontSize:14, color:'var(--text-dim)', marginBottom:16 }}>{EXERCISES[exIdx].name}</div>
      <div className="prog-track prog-track-thick" style={{ marginBottom:20 }}>
        <div className="prog-fill" style={{ width:`${pct}%`, background:col }}/>
      </div>
      <div style={{ display:'flex', gap:8, justifyContent:'center' }}>
        <button className="btn btn-ghost" onClick={reset}>Reset</button>
        <button className={`btn ${running?'btn-danger':'btn-accent'}`} style={{ minWidth:100 }} onClick={()=>setRunning(r=>!r)}>
          {running?'⏸ Pause':'▶ Start'}
        </button>
      </div>
    </div>
  );
}

export default function WorkoutTab({ state, setExerciseWeight, logWorkout }) {
  const today = new Date().toISOString().slice(0,10);
  const dayOfWeek = (new Date().getDay()+6)%7;
  const cfg = DAY_CONFIG[dayOfWeek];
  const todayLogged = state.workoutSessions.some(w=>w.date===today);

  return (
    <div className="page fade-in">
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--red)', marginBottom:4 }}>7kg dumbbells · 3 rounds</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:20 }}>
          WORKOUT<br/><span style={{ color:'var(--red)' }}>CIRCUIT</span>
        </div>
      </div>

      {/* Today status */}
      <div style={{ margin:'0 20px 12px', background: cfg.type==='lift'?'rgba(255,59,59,0.06)':'var(--surface)', border:`1px solid ${cfg.type==='lift'?'rgba(255,59,59,0.2)':'var(--border2)'}`, borderRadius:'var(--radius-xl)', padding:'16px 18px', display:'flex', alignItems:'center', justifyContent:'space-between', gap:10 }}>
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>{cfg.type==='lift'?'🏋️ Lift day today!':` Today — ${cfg.label}`}</div>
          <div style={{ fontSize:12, color:'var(--text-dim)', marginTop:2 }}>{cfg.type==='lift'?'Complete all 10 exercises × 3 rounds':'Rest or active recovery today'}</div>
        </div>
        {cfg.type==='lift' && (
          <button className={`btn btn-sm ${todayLogged?'btn-accent':''}`} onClick={()=>logWorkout(today)}>
            {todayLogged?'✓ Done!':'Mark done'}
          </button>
        )}
      </div>

      {/* Week schedule */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'16px 18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:12 }}>This week</div>
        <div style={{ display:'flex', gap:4 }}>
          {DAYS.map((d,i)=>{
            const dc=DAY_CONFIG[i];
            const col=dc.type==='lift'?'var(--red)':dc.type==='cycle'?'var(--blue-light)':dc.type==='prep'?'var(--orange)':'var(--text-muted)';
            const bg=dc.type==='lift'?'rgba(255,59,59,0.08)':dc.type==='cycle'?'rgba(77,159,255,0.08)':dc.type==='prep'?'rgba(255,107,53,0.08)':'var(--surface2)';
            return (
              <div key={i} style={{ flex:1, textAlign:'center', padding:'8px 2px', borderRadius:'var(--radius)', background:bg }}>
                <div style={{ fontSize:9, color:'var(--text-muted)', textTransform:'uppercase', letterSpacing:0.5 }}>{d}</div>
                <div style={{ fontSize:18, margin:'3px 0' }}>{dc.icon}</div>
                <div style={{ fontSize:8, color:col, fontWeight:700 }}>{dc.type==='lift'?'LIFT':dc.type==='cycle'?'RIDE':dc.type==='prep'?'PREP':'REST'}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timer */}
      <Timer/>

      {/* Exercises */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:4 }}>Exercises</div>
        <div style={{ fontSize:12, color:'var(--text-dim)', marginBottom:14 }}>Enter your weight. Start at 7kg. Slow the tempo (3s down) before adding weight.</div>
        {EXERCISES.map((ex,i)=>(
          <div key={i} className="list-row">
            <div style={{ width:28, height:28, borderRadius:'50%', background:'var(--surface2)', border:'1px solid var(--border)', display:'flex', alignItems:'center', justifyContent:'center', fontFamily:'Bebas Neue', fontSize:15, color:'var(--text-dim)', flexShrink:0 }}>{i+1}</div>
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', alignItems:'center', gap:8, flexWrap:'wrap' }}>
                <span style={{ fontWeight:700, fontSize:14 }}>{ex.name}</span>
                <span style={{ fontSize:11, color:'var(--text-muted)', fontFamily:'JetBrains Mono' }}>{ex.sets}</span>
              </div>
              <div style={{ fontSize:11, color:'var(--text-dim)', marginTop:2 }}>{ex.muscle}</div>
            </div>
            {ex.weight ? (
              <input
                className="input"
                type="text"
                placeholder="7kg"
                value={state.exerciseWeights[ex.name]||''}
                onChange={e=>setExerciseWeight(ex.name,e.target.value)}
                style={{ width:66, padding:'7px 8px', fontSize:13, textAlign:'center' }}
              />
            ) : (
              <span style={{ fontSize:11, color:'var(--text-muted)', flexShrink:0 }}>bodyweight</span>
            )}
          </div>
        ))}
      </div>

      {/* Session log */}
      <div style={{ margin:'0 20px 20px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:12 }}>Session history</div>
        {state.workoutSessions.length===0 ? (
          <div className="empty"><div className="empty-icon">🏋️</div><div className="empty-title">No sessions yet</div><div className="empty-sub">Complete your first circuit today!</div></div>
        ) : state.workoutSessions.slice(0,8).map((s,i)=>(
          <div key={i} style={{ display:'flex', justifyContent:'space-between', padding:'9px 0', borderBottom:'1px solid var(--border2)', fontSize:13 }}>
            <span style={{ color:'var(--text-dim)', fontFamily:'JetBrains Mono' }}>{s.date}</span>
            <span className="badge badge-green">✓ Completed</span>
          </div>
        ))}
      </div>
    </div>
  );
}
