import React, { useState, useEffect, useRef } from 'react';
import { EXERCISES, DAY_CONFIG, DAYS } from './data';

function IntervalTimer() {
  const [phase, setPhase] = useState('work');
  const [secs, setSecs] = useState(40);
  const [running, setRunning] = useState(false);
  const [round, setRound] = useState(1);
  const [exIdx, setExIdx] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    intervalRef.current = setInterval(() => {
      setSecs(s => {
        if (s <= 1) {
          setPhase(p => {
            const next = p === 'work' ? 'rest' : 'work';
            if (p === 'rest') {
              setExIdx(ei => {
                const nextEx = ei + 1;
                if (nextEx >= EXERCISES.length) {
                  setRound(r => r + 1);
                  return 0;
                }
                return nextEx;
              });
            }
            return next;
          });
          return phase === 'work' ? 20 : 40;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intervalRef.current);
  }, [running, phase]);

  const reset = () => {
    clearInterval(intervalRef.current);
    setRunning(false); setPhase('work'); setSecs(40); setRound(1); setExIdx(0);
  };

  const pct = phase === 'work' ? ((40 - secs) / 40) * 100 : ((20 - secs) / 20) * 100;
  const isWork = phase === 'work';
  const color = isWork ? 'var(--red)' : 'var(--accent)';

  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div className="card-title" style={{ textAlign: 'left' }}>Interval timer</div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 12 }}>
        Round {round} · Exercise {exIdx + 1}/{EXERCISES.length}
      </div>

      {/* Big timer */}
      <div style={{
        fontSize: 72, fontFamily: 'Bebas Neue', letterSpacing: 2,
        color, lineHeight: 1, margin: '8px 0',
      }}>
        {String(secs).padStart(2, '0')}
      </div>

      <div style={{ fontWeight: 600, fontSize: 16, color, marginBottom: 4 }}>
        {isWork ? '💪 Work' : '😮‍💨 Rest'}
      </div>
      <div style={{ fontSize: 13, color: 'var(--text-dim)', marginBottom: 12 }}>
        {EXERCISES[exIdx].name}
      </div>

      <div className="progress-bar" style={{ height: 8, marginBottom: 16 }}>
        <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
      </div>

      <div style={{ display: 'flex', gap: 8, justifyContent: 'center' }}>
        <button className="btn" onClick={reset}>Reset</button>
        <button
          className={`btn ${running ? '' : 'btn-accent'}`}
          style={running ? { borderColor: 'var(--red)', color: 'var(--red)' } : {}}
          onClick={() => setRunning(r => !r)}
        >
          {running ? '⏸ Pause' : '▶ Start'}
        </button>
      </div>
    </div>
  );
}

export default function WorkoutTab({ state, setExerciseWeight, logWorkout }) {
  const today = new Date().toISOString().slice(0, 10);
  const dayOfWeek = (new Date().getDay() + 6) % 7;
  const cfg = DAY_CONFIG[dayOfWeek];
  const todayLogged = state.workoutSessions.some(w => w.date === today);

  return (
    <div className="page-content fade-in">
      <div style={{ fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 1, marginBottom: 4 }}>
        Workout <span style={{ color: 'var(--red)' }}>Circuit</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>
        7kg dumbbells · 40s work / 20s rest · 3 rounds · ~20 min
      </div>

      {/* Today status */}
      <div className="card" style={{
        borderColor: cfg.type === 'lift' ? 'rgba(255,123,114,0.3)' : 'var(--border2)',
        background: cfg.type === 'lift' ? 'var(--red-dim)' : 'var(--surface)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontWeight: 600 }}>
              {cfg.type === 'lift' ? '🏋️ Lift day today!' : `Today is a ${cfg.label}`}
            </div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>
              {cfg.type === 'lift' ? 'Complete all 10 exercises × 3 rounds' : 'Rest or active recovery'}
            </div>
          </div>
          {cfg.type === 'lift' && (
            <button
              className={`btn btn-sm ${todayLogged ? 'btn-accent' : ''}`}
              onClick={() => logWorkout(today)}
              style={todayLogged ? {} : {}}
            >
              {todayLogged ? '✓ Done!' : 'Mark done'}
            </button>
          )}
        </div>
      </div>

      {/* Weekly schedule */}
      <div className="card">
        <div className="card-title">Weekly schedule</div>
        <div style={{ display: 'flex', gap: 4 }}>
          {DAYS.map((d, i) => {
            const dc = DAY_CONFIG[i];
            const color = dc.type === 'lift' ? 'var(--red)' : dc.type === 'cycle' ? 'var(--blue)' : dc.type === 'prep' ? 'var(--orange)' : 'var(--text-muted)';
            const bg = dc.type === 'lift' ? 'var(--red-dim)' : dc.type === 'cycle' ? 'var(--blue-dim)' : dc.type === 'prep' ? 'var(--orange-dim)' : 'var(--surface2)';
            return (
              <div key={i} style={{
                flex: 1, textAlign: 'center', padding: '8px 2px',
                borderRadius: 'var(--radius)', background: bg,
              }}>
                <div style={{ fontSize: 10, color: 'var(--text-dim)', textTransform: 'uppercase', letterSpacing: 0.5 }}>{d}</div>
                <div style={{ fontSize: 16, margin: '2px 0' }}>{dc.icon}</div>
                <div style={{ fontSize: 9, color, fontWeight: 600 }}>
                  {dc.type === 'lift' ? 'LIFT' : dc.type === 'cycle' ? 'RIDE' : dc.type === 'prep' ? 'PREP' : 'REST'}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Timer */}
      <IntervalTimer />

      {/* Exercises with weight logging */}
      <div className="card">
        <div className="card-title">Exercises — log your weights</div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 12 }}>
          Start at 7kg. When it feels easy, slow the tempo (3s down / 1s up) before adding weight.
        </div>
        {EXERCISES.map((ex, i) => (
          <div key={i} style={{
            padding: '12px 0',
            borderBottom: i < EXERCISES.length - 1 ? '1px solid var(--border2)' : 'none',
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, fontSize: 14 }}>{ex.name}</span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>{ex.sets}</span>
                </div>
                <div style={{ fontSize: 11, color: 'var(--text-dim)', marginTop: 2 }}>{ex.muscle}</div>
              </div>
              {ex.weight ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                  <input
                    className="input"
                    type="text"
                    placeholder="7kg"
                    value={state.exerciseWeights[ex.name] || ''}
                    onChange={e => setExerciseWeight(ex.name, e.target.value)}
                    style={{ width: 64, padding: '6px 8px', fontSize: 13, textAlign: 'center' }}
                  />
                </div>
              ) : (
                <span style={{ fontSize: 11, color: 'var(--text-muted)', flexShrink: 0 }}>bodyweight</span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Session history */}
      <div className="card">
        <div className="card-title">Session history</div>
        {state.workoutSessions.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏋️</div>
            Complete your first session today!
          </div>
        ) : (
          state.workoutSessions.slice(0, 10).map((s, i) => (
            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border2)', fontSize: 13 }}>
              <span style={{ color: 'var(--text-dim)' }}>{s.date}</span>
              <span className="badge badge-green">✓ Completed</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
