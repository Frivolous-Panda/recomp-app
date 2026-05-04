import React, { useState } from 'react';
import { DAYS, DAY_CONFIG, DAY_NOTES, MEALS, MACRO_TARGETS } from './data';

function MacroRing({ label, value, target, color }) {
  const pct = Math.min(100, Math.round((value / target) * 100));
  return (
    <div className="metric-card" style={{ flex: 1 }}>
      <div className="metric-value" style={{ color, fontSize: '24px' }}>{value}</div>
      <div className="metric-label" style={{ color: 'var(--text-dim)' }}>{label}</div>
      <div className="metric-sub">/ {target}{label === 'Cals' ? '' : 'g'}</div>
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

function MealRow({ meal, logged, onToggle }) {
  const typeColors = { breakfast: 'var(--yellow)', lunch: 'var(--accent)', snack: 'var(--orange)', dinner: 'var(--blue)' };
  return (
    <div style={{
      display: 'flex', gap: '12px', alignItems: 'flex-start',
      padding: '12px 0', borderBottom: '1px solid var(--border2)',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: 24, height: 24, borderRadius: '50%', flexShrink: 0, marginTop: 2,
          border: `2px solid ${logged ? 'var(--accent)' : 'var(--border)'}`,
          background: logged ? 'var(--accent)' : 'transparent',
          color: logged ? '#0d1117' : 'transparent',
          cursor: 'pointer', fontSize: 13, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.15s',
        }}
      >✓</button>
      <div style={{ flex: 1, opacity: logged ? 0.6 : 1, transition: 'opacity 0.2s' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span style={{ fontWeight: 600, fontSize: 14 }}>{meal.name}</span>
          <span style={{ fontSize: 10, color: typeColors[meal.type], background: `${typeColors[meal.type]}18`, padding: '2px 6px', borderRadius: 4, fontWeight: 600 }}>{meal.time}</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 3, lineHeight: 1.5 }}>{meal.desc}</div>
        <div className="macro-row">
          <span className="badge badge-red">P {meal.p}g</span>
          <span className="badge badge-yellow">C {meal.c}g</span>
          <span className="badge badge-green">F {meal.f}g</span>
          <span className="badge badge-accent">{meal.kcal} kcal</span>
        </div>
      </div>
    </div>
  );
}

function CustomMealRow({ meal, onToggle, onDelete }) {
  return (
    <div style={{
      display: 'flex', gap: '12px', alignItems: 'flex-start',
      padding: '12px 0', borderBottom: '1px solid var(--border2)',
    }}>
      <button
        onClick={onToggle}
        style={{
          width: 24, height: 24, borderRadius: '50%', flexShrink: 0, marginTop: 2,
          border: `2px solid ${meal.logged ? 'var(--accent)' : 'var(--border)'}`,
          background: meal.logged ? 'var(--accent)' : 'transparent',
          color: meal.logged ? '#0d1117' : 'transparent',
          cursor: 'pointer', fontSize: 13, fontWeight: 700,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.15s',
        }}
      >✓</button>
      <div style={{ flex: 1, opacity: meal.logged ? 0.6 : 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <span style={{ fontWeight: 600, fontSize: 14 }}>{meal.name}</span>
              <span style={{ fontSize: 10, background: 'var(--orange-dim)', color: 'var(--orange)', padding: '2px 6px', borderRadius: 4, fontWeight: 600 }}>custom</span>
            </div>
            {meal.desc && <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 2 }}>{meal.desc}</div>}
          </div>
          <button onClick={onDelete} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', fontSize: 18, lineHeight: 1, padding: '0 0 0 8px' }}>×</button>
        </div>
        <div className="macro-row">
          <span className="badge badge-red">P {meal.p}g</span>
          <span className="badge badge-yellow">C {meal.c}g</span>
          <span className="badge badge-green">F {meal.f}g</span>
          <span className="badge badge-accent">{meal.kcal} kcal</span>
        </div>
      </div>
    </div>
  );
}

function AddMealModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name: '', desc: '', p: '', c: '', f: '', kcal: '', type: 'snack' });
  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  // Auto-calculate kcal from macros
  const autoKcal = Math.round((+form.p * 4) + (+form.c * 4) + (+form.f * 9));

  const handleSubmit = () => {
    if (!form.name || (!form.kcal && !autoKcal)) { alert('Please enter at least a name and macros.'); return; }
    onAdd({
      name: form.name,
      desc: form.desc,
      p: +form.p || 0,
      c: +form.c || 0,
      f: +form.f || 0,
      kcal: +form.kcal || autoKcal,
      type: form.type,
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal-sheet">
        <div className="modal-handle" />
        <div className="modal-title">Add Custom Meal</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div className="input-group">
            <label className="input-label">Meal name *</label>
            <input className="input" placeholder="e.g. Protein shake + banana" value={form.name} onChange={e => set('name', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Description (optional)</label>
            <input className="input" placeholder="Ingredients or notes" value={form.desc} onChange={e => set('desc', e.target.value)} />
          </div>
          <div className="input-group">
            <label className="input-label">Meal type</label>
            <select className="input" value={form.type} onChange={e => set('type', e.target.value)}>
              <option value="breakfast">Breakfast</option>
              <option value="snack">Snack</option>
              <option value="lunch">Lunch</option>
              <option value="dinner">Dinner</option>
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[['Protein (g)', 'p', 'badge-red'], ['Carbs (g)', 'c', 'badge-yellow'], ['Fat (g)', 'f', 'badge-green']].map(([label, key, cls]) => (
              <div className="input-group" key={key}>
                <label className="input-label"><span className={`badge ${cls}`}>{label}</span></label>
                <input className="input" type="number" min="0" max="500" placeholder="0" value={form[key]} onChange={e => set(key, e.target.value)} />
              </div>
            ))}
          </div>
          <div className="input-group">
            <label className="input-label">Calories (kcal) — auto: {autoKcal}</label>
            <input className="input" type="number" min="0" placeholder={`${autoKcal || 0} (auto-calculated)`} value={form.kcal} onChange={e => set('kcal', e.target.value)} />
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button className="btn btn-full" onClick={onClose}>Cancel</button>
            <button className="btn btn-accent btn-full" onClick={handleSubmit}>Add meal</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FoodTab({ state, toggleMeal, addCustomMeal, toggleCustomMeal, deleteCustomMeal, toggleWater, selectDay }) {
  const [showAddMeal, setShowAddMeal] = useState(false);
  const day = state.selectedDay;
  const meals = MEALS[day];
  const customMeals = state.customMeals[day] || [];
  const logged = state.loggedMeals[day];
  const cfg = DAY_CONFIG[day];

  // Calculate logged macros
  const loggedMacros = meals.reduce((acc, m, i) => {
    if (!logged[i]) return acc;
    return { p: acc.p + m.p, c: acc.c + m.c, f: acc.f + m.f, kcal: acc.kcal + m.kcal };
  }, { p: 0, c: 0, f: 0, kcal: 0 });

  const customLoggedMacros = customMeals.filter(m => m.logged).reduce((acc, m) => ({
    p: acc.p + m.p, c: acc.c + m.c, f: acc.f + m.f, kcal: acc.kcal + m.kcal,
  }), { p: 0, c: 0, f: 0, kcal: 0 });

  const totals = {
    p:    loggedMacros.p    + customLoggedMacros.p,
    c:    loggedMacros.c    + customLoggedMacros.c,
    f:    loggedMacros.f    + customLoggedMacros.f,
    kcal: loggedMacros.kcal + customLoggedMacros.kcal,
  };

  const waterCount = state.water.filter(Boolean).length;

  return (
    <div className="page-content fade-in">
      {/* Header */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 1, lineHeight: 1 }}>
          Food & <span style={{ color: 'var(--accent)' }}>Macros</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 4 }}>
          {new Date().toLocaleDateString('en-AU', { weekday: 'long', day: 'numeric', month: 'long' })}
        </div>
      </div>

      {/* Day selector */}
      <div style={{ display: 'flex', gap: 6, overflowX: 'auto', paddingBottom: 4, marginBottom: 16 }}>
        {['M','T','W','T','F','S','S'].map((d, i) => (
          <button
            key={i}
            onClick={() => selectDay(i)}
            style={{
              flexShrink: 0, width: 40, height: 48,
              borderRadius: 'var(--radius)',
              border: `1px solid ${i === day ? 'var(--accent)' : 'var(--border2)'}`,
              background: i === day ? 'var(--accent-dim)' : 'var(--surface2)',
              color: i === day ? 'var(--accent)' : 'var(--text-dim)',
              cursor: 'pointer', fontWeight: i === day ? 600 : 400,
              display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2,
              fontSize: 13,
            }}
          >
            <span>{d}</span>
            <span style={{ fontSize: 9, color: i === day ? 'var(--accent)' : 'var(--text-muted)', fontFamily: 'JetBrains Mono' }}>
              {cfg.icon === '🏋️' ? 'LFT' : cfg.icon === '🚴' ? 'CYC' : cfg.icon === '🍳' ? 'PRE' : 'RST'}
            </span>
          </button>
        ))}
      </div>

      {/* Day info */}
      <div className="card" style={{ borderColor: 'var(--border)', marginBottom: 12 }}>
        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 28 }}>{cfg.icon}</span>
          <div>
            <div style={{ fontWeight: 600, fontSize: 15 }}>{cfg.label}</div>
            <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 3, lineHeight: 1.5 }}>{DAY_NOTES[day]}</div>
          </div>
        </div>
      </div>

      {/* Macro summary */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <MacroRing label="Cals" value={totals.kcal} target={1950} color="var(--accent)" />
        <MacroRing label="P"    value={totals.p}    target={155}  color="var(--red)" />
        <MacroRing label="C"    value={totals.c}    target={190}  color="var(--yellow)" />
        <MacroRing label="F"    value={totals.f}    target={60}   color="var(--green)" />
      </div>

      {/* Meals */}
      <div className="card">
        <div className="section-header">
          <div className="section-title">Today's meals</div>
          <button className="btn btn-sm btn-accent" onClick={() => setShowAddMeal(true)}>+ Add</button>
        </div>

        {meals.map((meal, i) => (
          <MealRow key={i} meal={meal} logged={logged[i]} onToggle={() => toggleMeal(day, i)} />
        ))}

        {customMeals.length > 0 && (
          <>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: 1, margin: '12px 0 0', fontWeight: 600 }}>Custom entries</div>
            {customMeals.map(m => (
              <CustomMealRow
                key={m.id}
                meal={m}
                onToggle={() => toggleCustomMeal(day, m.id)}
                onDelete={() => deleteCustomMeal(day, m.id)}
              />
            ))}
          </>
        )}

        {meals.length === 0 && customMeals.length === 0 && (
          <div className="empty-state"><div className="empty-icon">🍽️</div>No meals yet</div>
        )}
      </div>

      {/* Water */}
      <div className="card">
        <div className="card-title">Water tracker</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {state.water.map((filled, i) => (
            <button
              key={i}
              onClick={() => toggleWater(i)}
              style={{
                width: 38, height: 44,
                borderRadius: 'var(--radius)',
                border: `1px solid ${filled ? 'var(--blue)' : 'var(--border2)'}`,
                background: filled ? 'var(--blue-dim)' : 'var(--surface2)',
                cursor: 'pointer', fontSize: 20,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.15s',
              }}
            >💧</button>
          ))}
        </div>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', marginTop: 10 }}>
          <strong style={{ color: 'var(--blue)' }}>{waterCount * 375}ml</strong> of 3,000ml — {waterCount}/8 glasses
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${Math.min(100, (waterCount / 8) * 100)}%`, background: 'var(--blue)' }} />
        </div>
      </div>

      {showAddMeal && (
        <AddMealModal
          onClose={() => setShowAddMeal(false)}
          onAdd={(meal) => addCustomMeal(day, meal)}
        />
      )}
    </div>
  );
}
