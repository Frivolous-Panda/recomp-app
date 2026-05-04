import React, { useState } from 'react';
import { DAYS, DAY_CONFIG, DAY_NOTES, MEALS, MACRO_TARGETS } from './data';

function MacroBar({ label, value, target, color }) {
  const pct = Math.min(100, Math.round((value / target) * 100));
  return (
    <div style={{ flex:1 }}>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'baseline', marginBottom:4 }}>
        <span style={{ fontSize:10, fontWeight:700, letterSpacing:1, textTransform:'uppercase', color:'var(--text-muted)' }}>{label}</span>
        <span style={{ fontFamily:'Bebas Neue', fontSize:20, color }}>{value}<span style={{ fontSize:11, color:'var(--text-muted)', fontFamily:'DM Sans', fontWeight:400 }}>/{target}</span></span>
      </div>
      <div className="prog-track"><div className="prog-fill" style={{ width:`${pct}%`, background:color }} /></div>
    </div>
  );
}

function AddMealModal({ onClose, onAdd }) {
  const [form, setForm] = useState({ name:'', desc:'', p:'', c:'', f:'', kcal:'', type:'snack' });
  const set = (k,v) => setForm(f => ({ ...f, [k]:v }));
  const autoKcal = Math.round((+form.p*4)+(+form.c*4)+(+form.f*9));
  const submit = () => {
    if (!form.name) { alert('Please enter a meal name.'); return; }
    onAdd({ name:form.name, desc:form.desc, p:+form.p||0, c:+form.c||0, f:+form.f||0, kcal:+form.kcal||autoKcal, type:form.type });
    onClose();
  };
  return (
    <div className="modal-overlay" onClick={e => e.target===e.currentTarget && onClose()}>
      <div className="modal-sheet">
        <div className="modal-handle"/>
        <div className="modal-title">Add Custom Meal</div>
        <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
          <div className="input-group"><label className="input-label">Meal name *</label><input className="input" placeholder="e.g. Protein shake" value={form.name} onChange={e=>set('name',e.target.value)}/></div>
          <div className="input-group"><label className="input-label">Notes (optional)</label><input className="input" placeholder="Ingredients or where you ate" value={form.desc} onChange={e=>set('desc',e.target.value)}/></div>
          <div className="input-group"><label className="input-label">Meal type</label>
            <select className="input" value={form.type} onChange={e=>set('type',e.target.value)}>
              <option value="breakfast">Breakfast</option><option value="snack">Snack</option><option value="lunch">Lunch</option><option value="dinner">Dinner</option>
            </select>
          </div>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr 1fr', gap:8 }}>
            {[['Protein g','p','var(--red)'],['Carbs g','c','var(--yellow)'],['Fat g','f','var(--green)']].map(([lbl,k,col])=>(
              <div className="input-group" key={k}>
                <label className="input-label" style={{ color:col }}>{lbl}</label>
                <input className="input" type="number" min="0" placeholder="0" value={form[k]} onChange={e=>set(k,e.target.value)}/>
              </div>
            ))}
          </div>
          <div className="input-group">
            <label className="input-label">Calories — auto: {autoKcal} kcal</label>
            <input className="input" type="number" min="0" placeholder={`${autoKcal||0}`} value={form.kcal} onChange={e=>set('kcal',e.target.value)}/>
          </div>
          <div style={{ display:'flex', gap:8, paddingTop:4 }}>
            <button className="btn btn-ghost btn-full" onClick={onClose}>Cancel</button>
            <button className="btn btn-accent btn-full" onClick={submit}>Add meal</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FoodTab({ state, toggleMeal, addCustomMeal, toggleCustomMeal, deleteCustomMeal, toggleWater, selectDay }) {
  const [showAdd, setShowAdd] = useState(false);
  const day = state.selectedDay;
  const meals = MEALS[day];
  const custom = state.customMeals[day]||[];
  const logged = state.loggedMeals[day];
  const cfg = DAY_CONFIG[day];
  const typeColor = { breakfast:'var(--yellow)', lunch:'var(--accent)', snack:'var(--orange)', dinner:'var(--blue-light)' };

  const totals = [
    ...meals.filter((_,i)=>logged[i]),
    ...custom.filter(m=>m.logged),
  ].reduce((a,m)=>({ p:a.p+m.p, c:a.c+m.c, f:a.f+m.f, kcal:a.kcal+m.kcal }),{p:0,c:0,f:0,kcal:0});

  const waterCount = state.water.filter(Boolean).length;

  return (
    <div className="page fade-in">
      {/* Header */}
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)', marginBottom:4 }}>
          {new Date().toLocaleDateString('en-AU',{weekday:'long', day:'numeric', month:'long'})}
        </div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:6 }}>
          FOOD &<br/><span style={{ color:'var(--accent)' }}>MACROS</span>
        </div>
      </div>

      {/* Day pills */}
      <div className="day-pills">
        {['M','T','W','T','F','S','S'].map((d,i)=>{
          const hasData = state.loggedMeals[i].some(Boolean)||(state.customMeals[i]||[]).some(m=>m.logged);
          return (
            <button key={i} className={`day-pill${i===day?' active':''}${hasData?' has-data':''}`} onClick={()=>selectDay(i)}>
              <span className="day-pill-letter">{d}</span>
              <span className="day-pill-dot"/>
            </button>
          );
        })}
      </div>

      {/* Day banner */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'14px 18px', display:'flex', gap:12, alignItems:'center' }}>
        <span style={{ fontSize:32 }}>{cfg.icon}</span>
        <div>
          <div style={{ fontWeight:700, fontSize:15 }}>{cfg.label}</div>
          <div style={{ fontSize:12, color:'var(--text-dim)', marginTop:2, lineHeight:1.5 }}>{DAY_NOTES[day]}</div>
        </div>
      </div>

      {/* Calories hero */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'20px 18px' }}>
        <div style={{ display:'flex', alignItems:'baseline', gap:6, marginBottom:16 }}>
          <span style={{ fontFamily:'Bebas Neue', fontSize:56, lineHeight:1, color:'var(--accent)' }}>{totals.kcal}</span>
          <div>
            <div style={{ fontFamily:'Bebas Neue', fontSize:24, color:'var(--text-dim)' }}>/ 1950</div>
            <div style={{ fontSize:10, fontWeight:700, letterSpacing:1.5, textTransform:'uppercase', color:'var(--text-muted)' }}>KCAL</div>
          </div>
        </div>
        <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
          <MacroBar label="Protein" value={totals.p} target={155} color="var(--red)"/>
          <MacroBar label="Carbs"   value={totals.c} target={190} color="var(--yellow)"/>
          <MacroBar label="Fat"     value={totals.f} target={60}  color="var(--green)"/>
        </div>
      </div>

      {/* Meals */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:14 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)' }}>Today's meals</div>
          <button className="btn btn-sm btn-accent" onClick={()=>setShowAdd(true)}>+ Add</button>
        </div>

        {meals.map((meal,i)=>{
          const done = logged[i];
          const col = typeColor[meal.type]||'var(--accent)';
          return (
            <div key={i} className="list-row">
              <div className={`check-circle${done?' done':''}`} onClick={()=>toggleMeal(day,i)}>✓</div>
              <div style={{ flex:1, opacity:done?0.5:1, transition:'opacity 0.2s' }}>
                <div style={{ display:'flex', alignItems:'center', gap:7, flexWrap:'wrap' }}>
                  <span style={{ fontWeight:700, fontSize:14 }}>{meal.name}</span>
                  <span style={{ fontSize:10, padding:'2px 7px', borderRadius:999, background:`${col}18`, color:col, fontWeight:700 }}>{meal.time}</span>
                </div>
                <div style={{ fontSize:12, color:'var(--text-dim)', marginTop:2, lineHeight:1.5 }}>{meal.desc}</div>
                <div className="macro-tags">
                  <span className="macro-tag mtag-p">P {meal.p}g</span>
                  <span className="macro-tag mtag-c">C {meal.c}g</span>
                  <span className="macro-tag mtag-f">F {meal.f}g</span>
                  <span className="macro-tag mtag-k">{meal.kcal}kcal</span>
                </div>
              </div>
            </div>
          );
        })}

        {custom.length>0 && <>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--orange)', margin:'12px 0 0' }}>Custom entries</div>
          {custom.map(m=>(
            <div key={m.id} className="list-row">
              <div className={`check-circle${m.logged?' done':''}`} onClick={()=>toggleCustomMeal(day,m.id)}>✓</div>
              <div style={{ flex:1, opacity:m.logged?0.5:1 }}>
                <div style={{ display:'flex', justifyContent:'space-between' }}>
                  <div style={{ display:'flex', gap:7, alignItems:'center' }}>
                    <span style={{ fontWeight:700, fontSize:14 }}>{m.name}</span>
                    <span className="badge badge-orange" style={{ fontSize:9 }}>custom</span>
                  </div>
                  <button onClick={()=>deleteCustomMeal(day,m.id)} style={{ background:'none', border:'none', color:'var(--text-muted)', cursor:'pointer', fontSize:20, lineHeight:1 }}>×</button>
                </div>
                {m.desc && <div style={{ fontSize:12, color:'var(--text-dim)', marginTop:2 }}>{m.desc}</div>}
                <div className="macro-tags">
                  <span className="macro-tag mtag-p">P {m.p}g</span>
                  <span className="macro-tag mtag-c">C {m.c}g</span>
                  <span className="macro-tag mtag-f">F {m.f}g</span>
                  <span className="macro-tag mtag-k">{m.kcal}kcal</span>
                </div>
              </div>
            </div>
          ))}
        </>}
      </div>

      {/* Water */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:12 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)' }}>Water</div>
          <span style={{ fontFamily:'Bebas Neue', fontSize:24, color:'var(--blue-light)' }}>{waterCount*375}<span style={{ fontSize:14, color:'var(--text-muted)', fontFamily:'DM Sans', fontWeight:400 }}>ml</span></span>
        </div>
        <div style={{ display:'flex', gap:8 }}>
          {state.water.map((filled,i)=>(
            <button key={i} onClick={()=>toggleWater(i)} style={{
              flex:1, height:40, borderRadius:'var(--radius)',
              border:`1px solid ${filled?'var(--blue-light)':'var(--border2)'}`,
              background:filled?'rgba(77,159,255,0.15)':'var(--surface2)',
              cursor:'pointer', fontSize:16, transition:'all 0.15s',
              display:'flex', alignItems:'center', justifyContent:'center',
            }}>💧</button>
          ))}
        </div>
        <div className="prog-track prog-track-thick" style={{ marginTop:10 }}>
          <div className="prog-fill" style={{ width:`${Math.min(100,(waterCount/8)*100)}%`, background:'var(--blue-light)' }}/>
        </div>
        <div style={{ fontSize:11, color:'var(--text-muted)', marginTop:6 }}>{waterCount}/8 glasses · target 3,000ml/day</div>
      </div>

      {showAdd && <AddMealModal onClose={()=>setShowAdd(false)} onAdd={m=>addCustomMeal(day,m)}/>}
    </div>
  );
}
