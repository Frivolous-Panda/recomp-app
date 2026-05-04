import React from 'react';
import { MEALS, DAYS, DAY_CONFIG, HABITS, REMINDERS } from './data';

export function RemindersTab({ state, toggleReminder }) {
  const typeStyle = {
    cycling: { bg: 'var(--blue-dim)',   color: 'var(--blue)',   label: '🚴 Cycling'  },
    lift:    { bg: 'var(--red-dim)',    color: 'var(--red)',    label: '🏋️ Lift'     },
    meal:    { bg: 'var(--accent-dim)', color: 'var(--accent)', label: '🍳 Meal'     },
    habit:   { bg: 'var(--yellow-dim)', color: 'var(--yellow)', label: '✅ Habit'    },
  };

  return (
    <div className="page-content fade-in">
      <div style={{ fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 1, marginBottom: 4 }}>
        Schedule & <span style={{ color: 'var(--accent)' }}>Reminders</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>
        Based on your 9–6 work schedule and 6:30am ride days
      </div>

      <div className="card">
        <div className="card-title">Your reminders</div>
        {REMINDERS.map((r, i) => {
          const ts = typeStyle[r.type];
          const on = state.reminderToggles[i];
          return (
            <div key={i} style={{
              display: 'flex', gap: 12, alignItems: 'flex-start',
              padding: '13px 0', borderBottom: i < REMINDERS.length - 1 ? '1px solid var(--border2)' : 'none',
              opacity: on ? 1 : 0.45, transition: 'opacity 0.2s',
            }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{r.title}</span>
                  <span style={{
                    fontSize: 10, padding: '2px 7px', borderRadius: 4, fontWeight: 600,
                    background: ts.bg, color: ts.color,
                  }}>{ts.label}</span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2, fontFamily: 'JetBrains Mono' }}>{r.time}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 3 }}>{r.note}</div>
              </div>
              <label className="toggle" style={{ marginTop: 2 }}>
                <input type="checkbox" checked={on} onChange={() => toggleReminder(i)} />
                <div className="toggle-track" />
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ProgressTab({ state }) {
  const totalRides = state.rides.length;
  const weekRides = state.rides.filter(r => {
    const d = new Date(r.date), now = new Date();
    return (now - d) / (1000 * 60 * 60 * 24) <= 7;
  });
  const totalKm = state.rides.reduce((a, r) => a + r.km, 0);
  const totalCal = state.rides.reduce((a, r) => a + r.cal, 0);
  const habitsToday = HABITS.filter(h => state.habits[h.id]).length;
  const waterToday = state.water.filter(Boolean).length;
  const mealsDone = state.loggedMeals.flat().filter(Boolean).length;
  const customDone = state.customMeals.flat().filter(m => m.logged).length;

  const latestWeight = state.weights[0]?.val;
  const startWeight = 69;
  const weightDiff = latestWeight ? (latestWeight - startWeight).toFixed(1) : null;

  return (
    <div className="page-content fade-in">
      <div style={{ fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 1, marginBottom: 4 }}>
        My <span style={{ color: 'var(--accent)' }}>Progress</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>
        24M · 172cm · Starting weight: 69kg · Goal: body recomposition
      </div>

      {/* Top stats */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 12 }}>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--blue)' }}>{totalRides}</div>
          <div className="metric-label">Total rides</div>
          <div className="metric-sub">{totalKm.toFixed(0)} km · {totalCal} kcal</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--red)' }}>{state.workoutSessions.length}</div>
          <div className="metric-label">Lift sessions</div>
          <div className="metric-sub">this program</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--accent)' }}>{mealsDone + customDone}</div>
          <div className="metric-label">Meals logged</div>
          <div className="metric-sub">{customDone} custom</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--yellow)' }}>{habitsToday}</div>
          <div className="metric-label">Habits today</div>
          <div className="metric-sub">/ {HABITS.length} total</div>
        </div>
      </div>

      {/* Weight tracker */}
      <div className="card">
        <div className="card-title">Weight tracking</div>
        <div style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 12 }}>
          <div>
            <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>Start</div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: 28 }}>69.0 <span style={{ fontSize: 16 }}>kg</span></div>
          </div>
          <div style={{ fontSize: 24, color: 'var(--text-muted)' }}>→</div>
          <div>
            <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>Current</div>
            <div style={{ fontFamily: 'Bebas Neue', fontSize: 28, color: 'var(--accent)' }}>
              {latestWeight ? `${latestWeight.toFixed(1)}` : '—'} <span style={{ fontSize: 16 }}>kg</span>
            </div>
          </div>
          {weightDiff !== null && (
            <div>
              <div style={{ fontSize: 13, color: 'var(--text-dim)' }}>Change</div>
              <div style={{
                fontFamily: 'Bebas Neue', fontSize: 28,
                color: +weightDiff < 0 ? 'var(--green)' : +weightDiff > 0 ? 'var(--red)' : 'var(--text-dim)',
              }}>
                {+weightDiff > 0 ? '+' : ''}{weightDiff} <span style={{ fontSize: 16 }}>kg</span>
              </div>
            </div>
          )}
        </div>

        {state.weights.length > 1 ? (
          <WeightSparkline weights={[...state.weights].reverse()} />
        ) : (
          <div style={{ fontSize: 12, color: 'var(--text-muted)', textAlign: 'center', padding: '16px 0' }}>
            Log weight in Habits tab to see your chart
          </div>
        )}
      </div>

      {/* This week */}
      <div className="card">
        <div className="card-title">This week</div>
        {DAYS.map((d, i) => {
          const meals = MEALS[i];
          const logged = state.loggedMeals[i].filter(Boolean).length;
          const total = meals.length + (state.customMeals[i]?.length || 0);
          const cfg = DAY_CONFIG[i];
          return (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              padding: '9px 0', borderBottom: i < 6 ? '1px solid var(--border2)' : 'none',
            }}>
              <span style={{ fontSize: 16 }}>{cfg.icon}</span>
              <span style={{ fontWeight: 500, width: 28 }}>{d}</span>
              <span style={{ fontSize: 12, color: 'var(--text-dim)', flex: 1 }}>{cfg.label}</span>
              <span style={{ fontSize: 12, fontFamily: 'JetBrains Mono', color: logged > 0 ? 'var(--accent)' : 'var(--text-muted)' }}>
                {logged}/{meals.length} meals
              </span>
            </div>
          );
        })}
      </div>

      {/* Targets */}
      <div className="card">
        <div className="card-title">Recomp targets</div>
        {[
          ['Daily calories',  '1,950 kcal'],
          ['Protein target',  '155g / day'],
          ['Carb target',     '190g / day'],
          ['Fat target',      '60g / day'],
          ['Cycling target',  '3× week · 15–20km'],
          ['Lifting target',  'Mon + Thu (+ Sat opt.)'],
          ['Water target',    '3.0–3.5L / day'],
          ['Sodium limit',    '< 2,000mg / day'],
          ['Weekly budget',   '~$40 — Coles & Aldi'],
        ].map(([k, v]) => (
          <div key={k} style={{
            display: 'flex', justifyContent: 'space-between', padding: '8px 0',
            borderBottom: '1px solid var(--border2)', fontSize: 13,
          }}>
            <span style={{ color: 'var(--text-dim)' }}>{k}</span>
            <span style={{ fontWeight: 600, fontFamily: 'JetBrains Mono', color: 'var(--text)' }}>{v}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function WeightSparkline({ weights }) {
  if (weights.length < 2) return null;
  const vals = weights.map(w => w.val);
  const min = Math.min(...vals) - 0.5;
  const max = Math.max(...vals) + 0.5;
  const W = 300, H = 80;
  const pts = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * W;
    const y = H - ((v - min) / (max - min)) * H;
    return `${x},${y}`;
  });

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 80 }}>
      <polyline points={pts.join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
      {vals.map((v, i) => {
        const x = (i / (vals.length - 1)) * W;
        const y = H - ((v - min) / (max - min)) * H;
        return <circle key={i} cx={x} cy={y} r="3" fill="var(--accent)" />;
      })}
    </svg>
  );
}
