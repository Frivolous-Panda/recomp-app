import React, { useState } from 'react';

const CAL_RATE = { easy: 7, moderate: 9, hard: 11 };

export default function CyclingTab({ state, addRide, deleteRide }) {
  const [form, setForm] = useState({
    km: '', min: '', effort: 'moderate',
    date: new Date().toISOString().slice(0, 10),
  });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const estCal = form.km ? Math.round(+form.km * CAL_RATE[form.effort]) : 0;
  const avgSpeed = (form.km && form.min) ? (+form.km / (+form.min / 60)).toFixed(1) : null;

  const handleLog = () => {
    if (!form.km || !form.min) { alert('Please enter distance and duration.'); return; }
    addRide({
      id: Date.now(),
      km: +form.km,
      min: +form.min,
      effort: form.effort,
      cal: Math.round(+form.km * CAL_RATE[form.effort]),
      avgSpeed: +form.km / (+form.min / 60),
      date: form.date,
    });
    setForm(f => ({ ...f, km: '', min: '' }));
  };

  const rides = state.rides;
  const totalKm   = rides.reduce((a, r) => a + r.km, 0);
  const totalCal  = rides.reduce((a, r) => a + r.cal, 0);
  const weekRides = rides.filter(r => {
    const d = new Date(r.date), now = new Date();
    const diff = (now - d) / (1000 * 60 * 60 * 24);
    return diff <= 7;
  });

  return (
    <div className="page-content fade-in">
      <div style={{ fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 1, marginBottom: 4 }}>
        Cycling <span style={{ color: 'var(--blue)' }}>Log</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>
        Target: 3x week · 15–20km · 6:30am starts
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
        {[
          { label: 'Total rides', value: rides.length, sub: 'all time' },
          { label: 'This week', value: weekRides.length, sub: '/ 3 target' },
          { label: 'Total km', value: totalKm.toFixed(0), sub: 'cycled' },
        ].map(m => (
          <div key={m.label} className="metric-card">
            <div className="metric-value" style={{ color: 'var(--blue)' }}>{m.value}</div>
            <div className="metric-label">{m.label}</div>
            <div className="metric-sub">{m.sub}</div>
          </div>
        ))}
      </div>

      {/* Log form */}
      <div className="card">
        <div className="card-title">Log a ride</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
          <div className="input-group">
            <label className="input-label">Distance (km)</label>
            <input className="input" type="number" min="1" max="200" step="0.5" placeholder="e.g. 18" value={form.km} onChange={e => set('km', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Duration (min)</label>
            <input className="input" type="number" min="5" max="300" placeholder="e.g. 60" value={form.min} onChange={e => set('min', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Effort</label>
            <select className="input" value={form.effort} onChange={e => set('effort', e.target.value)}>
              <option value="easy">Easy / recovery</option>
              <option value="moderate">Moderate</option>
              <option value="hard">Hard / intervals</option>
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">Date</label>
            <input className="input" type="date" value={form.date} onChange={e => set('date', e.target.value)} />
          </div>
        </div>

        {/* Live preview */}
        {form.km && form.min && (
          <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
            <span className="badge badge-accent">~{estCal} kcal burned</span>
            <span className="badge badge-blue">{avgSpeed} km/h avg</span>
          </div>
        )}

        <button className="btn btn-accent btn-full" onClick={handleLog}>Log ride 🚴</button>
      </div>

      {/* Weekly progress */}
      <div className="card">
        <div className="card-title">Weekly rides ({weekRides.length}/3)</div>
        <div className="progress-bar" style={{ height: 8, marginTop: 0 }}>
          <div className="progress-fill" style={{ width: `${Math.min(100, (weekRides.length / 3) * 100)}%`, background: 'var(--blue)' }} />
        </div>
        {weekRides.length >= 3 && (
          <div style={{ fontSize: 12, color: 'var(--accent)', marginTop: 8 }}>
            🎉 Weekly target hit! Great work.
          </div>
        )}
      </div>

      {/* History */}
      <div className="card">
        <div className="card-title">Ride history</div>
        {rides.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🚴</div>
            No rides yet. Your first 6:30am ride awaits!
          </div>
        ) : (
          rides.slice(0, 15).map(r => (
            <div key={r.id} style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '10px 0', borderBottom: '1px solid var(--border2)', gap: 8,
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{r.km} km</span>
                  <span className={`badge ${r.effort === 'hard' ? 'badge-red' : r.effort === 'easy' ? 'badge-green' : 'badge-blue'}`}>{r.effort}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2, fontFamily: 'JetBrains Mono' }}>
                  {r.date} · {r.min}min · {r.avgSpeed.toFixed(1)}km/h · {r.cal}kcal
                </div>
              </div>
              <button
                onClick={() => deleteRide(r.id)}
                style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 20, padding: '0 4px', lineHeight: 1 }}
              >×</button>
            </div>
          ))
        )}
        {rides.length > 0 && (
          <div style={{ marginTop: 12, padding: '10px 0', borderTop: '1px solid var(--border2)', display: 'flex', justifyContent: 'space-between', fontSize: 13 }}>
            <span style={{ color: 'var(--text-dim)' }}>Total calories burned</span>
            <span style={{ fontWeight: 600, color: 'var(--accent)', fontFamily: 'JetBrains Mono' }}>{totalCal} kcal</span>
          </div>
        )}
      </div>

      <div className="card" style={{ background: 'var(--blue-dim)', borderColor: 'rgba(88,166,255,0.2)' }}>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--text)' }}>Calorie burn formula</strong> — based on your 69kg body weight.
          Easy = 7 cal/km · Moderate = 9 cal/km · Hard = 11 cal/km.
          Your 18km moderate ride burns ~<strong style={{ color: 'var(--blue)' }}>162 kcal</strong>.
          On ride days, eat 100–150 extra calories (your banana + YoPro pre-ride covers this perfectly ✓).
        </div>
      </div>
    </div>
  );
}
