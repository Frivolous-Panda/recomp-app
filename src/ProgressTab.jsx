import React from 'react';
import { MEALS, DAYS, DAY_CONFIG, HABITS, REMINDERS } from './data';

function Sparkline({ weights }) {
  if (weights.length<2) return null;
  const vals=[...weights].reverse().map(w=>w.val);
  const min=Math.min(...vals)-0.5, max=Math.max(...vals)+0.5;
  const W=300,H=70;
  const pts=vals.map((v,i)=>`${(i/(vals.length-1))*W},${H-((v-min)/(max-min))*H}`);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:70 }}>
      <polyline points={pts.join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"/>
      {vals.map((v,i)=>{
        const x=(i/(vals.length-1))*W, y=H-((v-min)/(max-min))*H;
        return <circle key={i} cx={x} cy={y} r="4" fill="var(--accent)"/>;
      })}
    </svg>
  );
}

export function RemindersTab({ state, toggleReminder }) {
  const style = {
    cycling:{ bg:'var(--blue-dim)',   color:'var(--blue-light)', label:'CYCLING' },
    lift:   { bg:'var(--red-dim)',    color:'var(--red)',        label:'LIFT'    },
    meal:   { bg:'var(--accent-dim)', color:'var(--accent)',     label:'MEAL'    },
    habit:  { bg:'var(--yellow-dim)', color:'var(--yellow)',     label:'HABIT'   },
  };
  return (
    <div className="page fade-in">
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)', marginBottom:4 }}>9–6 work schedule</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:20 }}>
          SCHEDULE &<br/><span style={{ color:'var(--accent)' }}>REMINDERS</span>
        </div>
      </div>
      <div style={{ margin:'0 20px 20px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        {REMINDERS.map((r,i)=>{
          const ts=style[r.type], on=state.reminderToggles[i];
          return (
            <div key={i} className="list-row" style={{ opacity:on?1:0.4, transition:'opacity 0.2s' }}>
              <div style={{ flex:1 }}>
                <div style={{ display:'flex', gap:8, alignItems:'center', flexWrap:'wrap' }}>
                  <span style={{ fontWeight:700, fontSize:14 }}>{r.title}</span>
                  <span style={{ fontSize:9, padding:'2px 8px', borderRadius:999, background:ts.bg, color:ts.color, fontWeight:700, letterSpacing:1 }}>{ts.label}</span>
                </div>
                <div style={{ fontSize:11, color:'var(--text-dim)', marginTop:2, fontFamily:'JetBrains Mono' }}>{r.time}</div>
                <div style={{ fontSize:12, color:'var(--text-muted)', marginTop:3 }}>{r.note}</div>
              </div>
              <label className="toggle">
                <input type="checkbox" checked={on} onChange={()=>{}} onClick={()=>toggleReminder(i)}/>
                <div className="toggle-track"/>
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProgressTab({ state }) {
  const totalRides=state.rides.length;
  const weekRides=state.rides.filter(r=>(new Date()-new Date(r.date))/(1000*60*60*24)<=7);
  const totalKm=state.rides.reduce((a,r)=>a+r.km,0);
  const totalCal=state.rides.reduce((a,r)=>a+r.cal,0);
  const habitsToday=HABITS.filter(h=>state.habits[h.id]).length;
  const mealsDone=state.loggedMeals.flat().filter(Boolean).length+(state.customMeals||[]).flat().filter(m=>m.logged).length;
  const latest=state.weights[0]?.val;
  const diff=latest?(latest-69).toFixed(1):null;

  return (
    <div className="page fade-in">
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)', marginBottom:4 }}>24M · 172cm · 69kg start</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:20 }}>
          MY<br/><span style={{ color:'var(--accent)' }}>PROGRESS</span>
        </div>
      </div>

      <div className="stat-strip">
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--blue-light)' }}>{totalRides}</div><div className="stat-lbl">Rides</div><div className="stat-sub">{totalKm.toFixed(0)}km</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--red)' }}>{state.workoutSessions.length}</div><div className="stat-lbl">Sessions</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--accent)' }}>{mealsDone}</div><div className="stat-lbl">Meals logged</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--yellow)' }}>{habitsToday}</div><div className="stat-lbl">Habits today</div></div>
      </div>

      {/* Weight card */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'20px 18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Weight tracking</div>
        <div style={{ display:'flex', gap:20, alignItems:'flex-end', marginBottom:16 }}>
          <div><div style={{ fontSize:11, color:'var(--text-muted)', marginBottom:2 }}>Start</div><div style={{ fontFamily:'Bebas Neue', fontSize:36 }}>69.0 <span style={{ fontSize:18 }}>kg</span></div></div>
          <div style={{ color:'var(--text-muted)', fontSize:24, marginBottom:8 }}>→</div>
          <div><div style={{ fontSize:11, color:'var(--text-muted)', marginBottom:2 }}>Current</div><div style={{ fontFamily:'Bebas Neue', fontSize:36, color:'var(--accent)' }}>{latest?`${latest.toFixed(1)}`:'—'} <span style={{ fontSize:18 }}>kg</span></div></div>
          {diff!==null && <div><div style={{ fontSize:11, color:'var(--text-muted)', marginBottom:2 }}>Change</div><div style={{ fontFamily:'Bebas Neue', fontSize:36, color:+diff<0?'var(--green)':+diff>0?'var(--red)':'var(--text-dim)' }}>{+diff>0?'+':''}{diff} <span style={{ fontSize:18 }}>kg</span></div></div>}
        </div>
        {state.weights.length>1?<Sparkline weights={state.weights}/>:<div style={{ fontSize:12, color:'var(--text-muted)', textAlign:'center', padding:'16px 0' }}>Log weight in Habits tab to see chart</div>}
      </div>

      {/* This week */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>This week</div>
        {DAYS.map((d,i)=>{
          const logged=state.loggedMeals[i].filter(Boolean).length;
          const total=MEALS[i].length;
          const cfg=DAY_CONFIG[i];
          return (
            <div key={i} style={{ display:'flex', alignItems:'center', gap:10, padding:'9px 0', borderBottom:i<6?'1px solid var(--border2)':'none' }}>
              <span style={{ fontSize:18 }}>{cfg.icon}</span>
              <span style={{ fontWeight:700, width:30, fontSize:13 }}>{d}</span>
              <span style={{ fontSize:12, color:'var(--text-dim)', flex:1 }}>{cfg.label}</span>
              <span style={{ fontSize:12, fontFamily:'JetBrains Mono', color:logged>0?'var(--accent)':'var(--text-muted)' }}>{logged}/{total}</span>
            </div>
          );
        })}
      </div>

      {/* Targets */}
      <div style={{ margin:'0 20px 20px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Recomp targets</div>
        {[['Daily calories','1,950 kcal'],['Protein','155g / day'],['Carbs','190g / day'],['Fat','60g / day'],['Cycling','3× week · 15–20km'],['Lifting','Mon + Thu (+ Sat opt.)'],['Water','3.0–3.5L / day'],['Sodium','< 2,000mg / day'],['Budget','~$40/week Coles & Aldi']].map(([k,v])=>(
          <div key={k} style={{ display:'flex', justifyContent:'space-between', padding:'8px 0', borderBottom:'1px solid var(--border2)', fontSize:13 }}>
            <span style={{ color:'var(--text-dim)' }}>{k}</span>
            <span style={{ fontWeight:600, fontFamily:'JetBrains Mono', color:'var(--text)' }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
