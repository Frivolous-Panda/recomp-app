import React from 'react';
import { GROCERY_ITEMS } from './data';

const CATEGORIES = [
  { key: 'proteins', label: '🥩 Proteins' },
  { key: 'vegs',     label: '🥦 Vegetables & Carbs' },
  { key: 'pantry',   label: '🫙 Pantry & Fats' },
];

export default function GroceryTab({ state, setGroceryState, resetGrocery }) {
  const allItems = Object.values(GROCERY_ITEMS).flat();
  const allStates = Object.values(state.groceryState).flat();
  const totalCost = allItems.reduce((a, i) => a + i.price, 0);
  const boughtCount = allStates.filter(s => s === 'have').length;
  const needCount = allStates.filter(s => s === 'need').length;
  const boughtCost = allItems.filter((_, i) => allStates[i] === 'have').reduce((a, item) => a + item.price, 0);

  return (
    <div className="page-content fade-in">
      <div style={{ fontFamily: 'Bebas Neue', fontSize: 32, letterSpacing: 1, marginBottom: 4 }}>
        Grocery <span style={{ color: 'var(--accent)' }}>List</span>
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)', marginBottom: 16 }}>
        Coles & Aldi — ~$40/week budget
      </div>

      {/* Budget summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8, marginBottom: 12 }}>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--accent)' }}>${totalCost.toFixed(0)}</div>
          <div className="metric-label">Est. total</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--green)' }}>{boughtCount}</div>
          <div className="metric-label">Got it</div>
          <div className="metric-sub">${boughtCost.toFixed(2)} spent</div>
        </div>
        <div className="metric-card">
          <div className="metric-value" style={{ color: 'var(--yellow)' }}>{needCount}</div>
          <div className="metric-label">Need it</div>
        </div>
      </div>

      {CATEGORIES.map(({ key, label }) => (
        <div className="card" key={key}>
          <div className="card-title">{label}</div>
          {GROCERY_ITEMS[key].map((item, i) => {
            const s = state.groceryState[key][i] || '';
            const isHave = s === 'have';
            const isNeed = s === 'need';
            return (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '11px 0', borderBottom: i < GROCERY_ITEMS[key].length - 1 ? '1px solid var(--border2)' : 'none',
              }}>
                {/* Status dot */}
                <div style={{
                  width: 10, height: 10, borderRadius: '50%', flexShrink: 0,
                  background: isHave ? 'var(--green)' : isNeed ? 'var(--yellow)' : 'var(--border)',
                }} />

                <div style={{ flex: 1 }}>
                  <div style={{
                    fontSize: 14, fontWeight: 500,
                    color: isHave ? 'var(--text-dim)' : 'var(--text)',
                    textDecoration: isHave ? 'line-through' : 'none',
                  }}>{item.name}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>{item.store}</div>
                </div>

                <span style={{
                  fontFamily: 'JetBrains Mono', fontSize: 13,
                  color: 'var(--text-dim)', flexShrink: 0,
                }}>${item.price.toFixed(2)}</span>

                <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                  <button
                    className={`btn btn-sm ${isHave ? 'btn-accent' : ''}`}
                    onClick={() => setGroceryState(key, i, 'have')}
                    style={isHave ? {} : { fontSize: 11, padding: '5px 8px' }}
                  >
                    {isHave ? '✓' : 'Got it'}
                  </button>
                  <button
                    className="btn btn-sm"
                    onClick={() => setGroceryState(key, i, 'need')}
                    style={isNeed ? { borderColor: 'var(--yellow)', color: 'var(--yellow)', fontSize: 11, padding: '5px 8px' } : { fontSize: 11, padding: '5px 8px' }}
                  >
                    {isNeed ? '!' : 'Need'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ))}

      <button className="btn btn-full btn-danger" onClick={resetGrocery} style={{ marginBottom: 8 }}>
        Reset for new week
      </button>

      <div className="card" style={{ background: 'var(--accent-dim)', borderColor: 'var(--accent-border)' }}>
        <div style={{ fontSize: 12, color: 'var(--text-dim)', lineHeight: 1.7 }}>
          <strong style={{ color: 'var(--text)' }}>Shopping tip:</strong> Go to Coles first for chicken, eggs & YoPro.
          Then Aldi for oats, paneer, frozen veg & pantry items — saves time and keeps you under $40.
        </div>
      </div>
    </div>
  );
}
