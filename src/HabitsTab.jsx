import React, { useState } from 'react';
import { HABITS } from './data';

export function HabitsTab({ state, toggleHabit, logWeight }) {
  const [weightInput, setWeightInput] = useState('');

  const handleLogWeight = () => {
    const v = parseFloat(weightInput);
    if (!v || v < 30 || v > 200) { alert('Please enter a valid weight (30–200 kg).'); return; }
    logWeight(v);
    setWeightInput('');
  };

  const doneCount = HABITS.filter(h => state.habits[h.id]).length;

  return (
    <div className="page-content fade-in">
      <div style={{ fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 1, marginBottom: 4 }}>
        Daily <span style={{ color: 'var(--accent)' }}>Habits</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>
        {doneCount}/{HABITS.length} done today — consistency is the goal
      </div>

      {/* Progress */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
          <span style={{ fontWeight: 600 }}>{doneCount} of {HABITS.length} habits</span>
          <span style={{ fontSize: 13, color: 'var(--accent)', fontFamily: 'JetBrains Mono' }}>
            {Math.round((doneCount / HABITS.length) * 100)}%
          </span>
        </div>
        <div className="progress-bar" style={{ height: 8 }}>
          <div className="progress-fill" style={{
            width: `${(doneCount / HABITS.length) * 100}%`,
            background: doneCount === HABITS.length ? 'var(--accent)' : 'var(--blue)',
          }} />
        </div>
        {doneCount === HABITS.length && (
          <div style={{ fontSize: 13, color: 'var(--accent)', marginTop: 8 }}>🎉 Perfect day! All habits complete.</div>
        )}
      </div>

      {/* Habits list */}
      <div className="card">
        <div className="card-title">Today's habits</div>
        {HABITS.map(habit => {
          const done = !!state.habits[habit.id];
          return (
            <div
              key={habit.id}
              onClick={() => toggleHabit(habit.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 12,
                padding: '13px 0', borderBottom: '1px solid var(--border2)',
                cursor: 'pointer',
              }}
            >
              <div style={{
                width: 26, height: 26, borderRadius: 6, flexShrink: 0,
                border: `2px solid ${done ? 'var(--accent)' : 'var(--border)'}`,
                background: done ? 'var(--accent)' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: done ? '#0d1117' : 'transparent', fontSize: 13, fontWeight: 700,
                transition: 'all 0.15s',
              }}>✓</div>
              <span style={{ fontSize: 16 }}>{habit.icon}</span>
              <span style={{
                flex: 1, fontSize: 14, fontWeight: 500,
                color: done ? 'var(--text-dim)' : 'var(--text)',
                textDecoration: done ? 'line-through' : 'none',
                transition: 'all 0.15s',
              }}>{habit.label}</span>
            </div>
          );
        })}
      </div>

      {/* Weight log */}
      <div className="card">
        <div className="card-title">Log weight</div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 12 }}>
          Weigh in Monday mornings — same time, same conditions (before eating)
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            className="input"
            type="number" step="0.1" min="30" max="200"
            placeholder="e.g. 68.8"
            value={weightInput}
            onChange={e => setWeightInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogWeight()}
            style={{ flex: 1 }}
          />
          <button className="btn btn-accent" onClick={handleLogWeight} style={{ flexShrink: 0 }}>Log kg</button>
        </div>

        {state.weights.length > 0 && (
          <div style={{ marginTop: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, fontWeight: 600, marginBottom: 8 }}>History</div>
            {state.weights.slice(0, 8).map((w, i) => {
              const prev = state.weights[i + 1];
              const diff = prev ? (w.val - prev.val).toFixed(1) : null;
              return (
                <div key={i} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '8px 0', borderBottom: '1px solid var(--border2)', fontSize: 13,
                }}>
                  <span style={{ color: 'var(--text-dim)' }}>{w.date}</span>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    {diff !== null && (
                      <span style={{
                        fontSize: 11, fontFamily: 'JetBrains Mono',
                        color: +diff < 0 ? 'var(--green)' : +diff > 0 ? 'var(--red)' : 'var(--text-dim)',
                      }}>
                        {+diff > 0 ? '+' : ''}{diff}kg
                      </span>
                    )}
                    <span style={{ fontWeight: 600, fontFamily: 'JetBrains Mono' }}>{w.val.toFixed(1)} kg</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
