import React, { useState } from 'react';
const CAL = { easy:7, moderate:9, hard:11 };

export default function CyclingTab({ state, addRide, deleteRide }) {
  const [form, setForm] = useState({ km:'', min:'', effort:'moderate', date:new Date().toISOString().slice(0,10) });
  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const estCal = form.km ? Math.round(+form.km*CAL[form.effort]) : 0;
  const avgSpeed = (form.km&&form.min) ? (+form.km/(+form.min/60)).toFixed(1) : null;
  const rides = state.rides;
  const totalKm = rides.reduce((a,r)=>a+r.km,0);
  const totalCal = rides.reduce((a,r)=>a+r.cal,0);
  const weekRides = rides.filter(r=>(new Date()-new Date(r.date))/(1000*60*60*24)<=7);

  const handleLog = () => {
    if (!form.km||!form.min){alert('Enter distance and duration.');return;}
    addRide({ id:Date.now(), km:+form.km, min:+form.min, effort:form.effort, cal:Math.round(+form.km*CAL[form.effort]), avgSpeed:+form.km/(+form.min/60), date:form.date });
    setForm(f=>({...f,km:'',min:''}));
  };

  return (
    <div className="page fade-in">
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--blue-light)', marginBottom:4 }}>6:30am starts</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:20 }}>
          CYCLING<br/><span style={{ color:'var(--blue-light)' }}>LOG</span>
        </div>
      </div>

      {/* Stats */}
      <div className="stat-strip">
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--blue-light)' }}>{rides.length}</div><div className="stat-lbl">Rides</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--blue-light)' }}>{weekRides.length}<span style={{ fontSize:14,color:'var(--text-muted)',fontFamily:'DM Sans' }}>/3</span></div><div className="stat-lbl">This week</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--blue-light)' }}>{totalKm.toFixed(0)}</div><div className="stat-lbl">Total km</div></div>
        <div className="stat-cell"><div className="stat-val" style={{ color:'var(--blue-light)' }}>{totalCal}</div><div className="stat-lbl">kcal</div></div>
      </div>

      {/* Weekly target */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:10 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)' }}>Weekly target</div>
          <span style={{ fontFamily:'Bebas Neue', fontSize:22, color: weekRides.length>=3?'var(--accent)':'var(--text)' }}>{weekRides.length} / 3 rides</span>
        </div>
        <div className="prog-track prog-track-thick">
          <div className="prog-fill" style={{ width:`${Math.min(100,(weekRides.length/3)*100)}%`, background:'var(--blue-light)' }}/>
        </div>
        {weekRides.length>=3 && <div style={{ fontSize:12, color:'var(--accent)', marginTop:8, fontWeight:600 }}>🎉 Weekly target smashed!</div>}
      </div>

      {/* Log form */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Log a ride</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:10, marginBottom:10 }}>
          <div className="input-group"><label className="input-label">Distance (km)</label><input className="input" type="number" min="1" max="200" step="0.5" placeholder="18" value={form.km} onChange={e=>set('km',e.target.value)}/></div>
          <div className="input-group"><label className="input-label">Duration (min)</label><input className="input" type="number" min="5" max="300" placeholder="60" value={form.min} onChange={e=>set('min',e.target.value)}/></div>
          <div className="input-group"><label className="input-label">Effort</label>
            <select className="input" value={form.effort} onChange={e=>set('effort',e.target.value)}>
              <option value="easy">Easy / recovery</option>
              <option value="moderate">Moderate</option>
              <option value="hard">Hard / intervals</option>
            </select>
          </div>
          <div className="input-group"><label className="input-label">Date</label><input className="input" type="date" value={form.date} onChange={e=>set('date',e.target.value)}/></div>
        </div>
        {form.km&&form.min && (
          <div style={{ display:'flex', gap:8, marginBottom:10 }}>
            <span className="badge badge-accent">~{estCal} kcal</span>
            <span className="badge badge-blue">{avgSpeed} km/h</span>
          </div>
        )}
        <button className="btn btn-accent btn-full" onClick={handleLog}>Log ride</button>
      </div>

      {/* History */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Ride history</div>
        {rides.length===0 ? (
          <div className="empty"><div className="empty-icon">🚴</div><div className="empty-title">No rides yet</div><div className="empty-sub">Your first 6:30am ride awaits!</div></div>
        ) : rides.slice(0,15).map(r=>(
          <div key={r.id} className="list-row">
            <div style={{ flex:1 }}>
              <div style={{ display:'flex', gap:7, alignItems:'center', flexWrap:'wrap' }}>
                <span style={{ fontFamily:'Bebas Neue', fontSize:22 }}>{r.km} <span style={{ fontSize:13, fontFamily:'DM Sans', color:'var(--text-dim)' }}>km</span></span>
                <span className={`badge ${r.effort==='hard'?'badge-red':r.effort==='easy'?'badge-green':'badge-blue'}`}>{r.effort}</span>
              </div>
              <div style={{ fontSize:11, color:'var(--text-dim)', marginTop:3, fontFamily:'JetBrains Mono' }}>
                {r.date} · {r.min}min · {r.avgSpeed.toFixed(1)}km/h · {r.cal}kcal
              </div>
            </div>
            <button onClick={()=>deleteRide(r.id)} style={{ background:'none', border:'none', cursor:'pointer', color:'var(--text-muted)', fontSize:22, lineHeight:1 }}>×</button>
          </div>
        ))}
      </div>

      <div style={{ margin:'0 20px 20px' }}>
        <div className="info-box">
          <strong>Calorie calc (69kg body weight)</strong><br/>
          Easy = 7 cal/km · Moderate = 9 cal/km · Hard = 11 cal/km.<br/>
          Your typical 18km moderate ride burns ~<strong>162 kcal</strong>. Banana + YoPro pre-ride covers this.
        </div>
      </div>
    </div>
  );
}
