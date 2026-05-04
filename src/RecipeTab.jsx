import React, { useState } from 'react';
import { RECIPES, MEAL_PREP_GUIDE } from './data';

function RecipeCard({ recipe, onClick }) {
  const tagColor = { 'Meal Prep':'var(--accent)', '15-min':'var(--orange)', 'High Protein':'var(--red)', Vegetarian:'var(--green)', Weekend:'var(--purple)', Breakfast:'var(--yellow)', Light:'var(--blue-light)' };
  return (
    <div onClick={onClick} style={{
      background:'var(--surface)', border:'1px solid var(--border2)',
      borderRadius:'var(--radius-xl)', margin:'0 20px 10px',
      cursor:'pointer', overflow:'hidden', transition:'border-color 0.15s',
    }}>
      <div style={{ padding:'18px 18px 14px' }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', gap:10 }}>
          <div style={{ flex:1 }}>
            <div style={{ fontWeight:700, fontSize:16, lineHeight:1.3, marginBottom:6 }}>{recipe.name}</div>
            <div style={{ display:'flex', gap:5, flexWrap:'wrap', marginBottom:8 }}>
              {recipe.tags.slice(0,3).map(t=>(
                <span key={t} style={{ fontSize:9, fontWeight:700, padding:'2px 8px', borderRadius:999, background:`${tagColor[t]||'var(--text-dim)'}18`, color:tagColor[t]||'var(--text-dim)', letterSpacing:0.5 }}>{t}</span>
              ))}
            </div>
            <div style={{ fontSize:12, color:'var(--text-dim)', lineHeight:1.5 }}>{recipe.desc}</div>
          </div>
          <div style={{ textAlign:'center', flexShrink:0 }}>
            <div style={{ fontFamily:'Bebas Neue', fontSize:36, lineHeight:1, color:'var(--accent)' }}>{recipe.macros.p}<span style={{ fontSize:14, color:'var(--text-dim)', fontFamily:'DM Sans' }}>g</span></div>
            <div style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:'uppercase', color:'var(--text-muted)' }}>protein</div>
          </div>
        </div>
        <div style={{ display:'flex', gap:14, marginTop:10, paddingTop:10, borderTop:'1px solid var(--border2)' }}>
          {[['⏱', recipe.time],['📊', `${recipe.macros.kcal} kcal`],['👨‍🍳', recipe.difficulty]].map(([ic,val])=>(
            <div key={val} style={{ fontSize:12, color:'var(--text-dim)', display:'flex', gap:4, alignItems:'center' }}>
              <span style={{ fontSize:13 }}>{ic}</span>{val}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RecipeDetail({ recipe, onBack }) {
  return (
    <div className="page fade-in">
      <div style={{ padding:'20px 20px 0' }}>
        <button onClick={onBack} style={{ background:'none', border:'none', color:'var(--accent)', cursor:'pointer', fontSize:13, fontWeight:700, letterSpacing:1, textTransform:'uppercase', display:'flex', alignItems:'center', gap:6, padding:0, marginBottom:16 }}>
          ← Back
        </button>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:4 }}>
          {recipe.difficulty} · {recipe.time}
        </div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:38, letterSpacing:1, lineHeight:1.05, marginBottom:10 }}>{recipe.name}</div>
        <div style={{ fontSize:13, color:'var(--text-dim)', lineHeight:1.6, marginBottom:16 }}>{recipe.desc}</div>
      </div>

      {/* Macro strip */}
      <div className="stat-strip">
        {[['KCAL',recipe.macros.kcal,'var(--accent)'],['PROTEIN',`${recipe.macros.p}g`,'var(--red)'],['CARBS',`${recipe.macros.c}g`,'var(--yellow)'],['FAT',`${recipe.macros.f}g`,'var(--green)']].map(([lbl,val,col])=>(
          <div key={lbl} className="stat-cell">
            <div className="stat-val" style={{ color:col, fontSize:22 }}>{val}</div>
            <div className="stat-lbl">{lbl}</div>
          </div>
        ))}
      </div>

      {/* Time breakdown */}
      <div style={{ margin:'0 20px 12px', display:'flex', gap:8 }}>
        <div style={{ flex:1, background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-lg)', padding:'12px', textAlign:'center' }}>
          <div style={{ fontFamily:'Bebas Neue', fontSize:24, color:'var(--text)' }}>{recipe.prepTime}</div>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:1, textTransform:'uppercase', color:'var(--text-muted)' }}>Prep</div>
        </div>
        <div style={{ flex:1, background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-lg)', padding:'12px', textAlign:'center' }}>
          <div style={{ fontFamily:'Bebas Neue', fontSize:24, color:'var(--text)' }}>{recipe.cookTime}</div>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:1, textTransform:'uppercase', color:'var(--text-muted)' }}>Cook</div>
        </div>
        <div style={{ flex:1, background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-lg)', padding:'12px', textAlign:'center' }}>
          <div style={{ fontFamily:'Bebas Neue', fontSize:24, color:'var(--text)' }}>{recipe.serves}</div>
          <div style={{ fontSize:10, fontWeight:700, letterSpacing:1, textTransform:'uppercase', color:'var(--text-muted)' }}>Serves</div>
        </div>
      </div>

      {/* Ingredients */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Ingredients</div>
        {recipe.ingredients.map((ing,i)=>(
          <div key={i} style={{ display:'flex', gap:10, padding:'8px 0', borderBottom: i<recipe.ingredients.length-1?'1px solid var(--border2)':'none' }}>
            <div style={{ width:6, height:6, borderRadius:'50%', background:'var(--accent)', flexShrink:0, marginTop:7 }}/>
            <span style={{ fontSize:14, color:'var(--text)', lineHeight:1.5 }}>{ing}</span>
          </div>
        ))}
      </div>

      {/* Steps */}
      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Method</div>
        {recipe.steps.map((step,i)=>(
          <div key={i} style={{ display:'flex', gap:14, marginBottom:16 }}>
            <div style={{
              width:28, height:28, borderRadius:'50%', flexShrink:0,
              background:'var(--accent)', color:'#000',
              display:'flex', alignItems:'center', justifyContent:'center',
              fontFamily:'Bebas Neue', fontSize:16, marginTop:1,
            }}>{i+1}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700, fontSize:14, marginBottom:4 }}>{step.title}</div>
              <div style={{ fontSize:13, color:'var(--text-dim)', lineHeight:1.6 }}>{step.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {recipe.mealPrepNote && (
        <div style={{ margin:'0 20px 12px' }}>
          <div className="info-box">
            <strong>🗓 Meal prep tip:</strong> {recipe.mealPrepNote}
          </div>
        </div>
      )}
      <div style={{ height:20 }}/>
    </div>
  );
}

function MealPrepGuide({ onBack }) {
  return (
    <div className="page fade-in">
      <div style={{ padding:'20px 20px 0' }}>
        <button onClick={onBack} style={{ background:'none', border:'none', color:'var(--accent)', cursor:'pointer', fontSize:13, fontWeight:700, letterSpacing:1, textTransform:'uppercase', display:'flex', alignItems:'center', gap:6, padding:0, marginBottom:16 }}>← Back</button>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)', marginBottom:4 }}>Sunday · {MEAL_PREP_GUIDE.duration}</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:38, letterSpacing:1, lineHeight:1.05, marginBottom:8 }}>{MEAL_PREP_GUIDE.title}</div>
        <div style={{ fontSize:13, color:'var(--text-dim)', lineHeight:1.6, marginBottom:16 }}>{MEAL_PREP_GUIDE.desc}</div>
      </div>

      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Step by step</div>
        {MEAL_PREP_GUIDE.steps.map((step,i)=>(
          <div key={i} style={{ display:'flex', gap:14, marginBottom:16 }}>
            <div style={{ flexShrink:0, width:48, textAlign:'right' }}>
              <span style={{ fontFamily:'Bebas Neue', fontSize:15, color:'var(--accent)' }}>{step.time}</span>
            </div>
            <div style={{ flex:1, paddingLeft:14, borderLeft:'2px solid var(--border2)' }}>
              <div style={{ fontWeight:700, fontSize:14, marginBottom:3 }}>{step.title}</div>
              <div style={{ fontSize:13, color:'var(--text-dim)', lineHeight:1.6 }}>{step.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ margin:'0 20px 12px', background:'var(--surface)', border:'1px solid var(--border2)', borderRadius:'var(--radius-xl)', padding:'18px' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)', marginBottom:14 }}>Pro tips</div>
        {MEAL_PREP_GUIDE.tips.map((tip,i)=>(
          <div key={i} style={{ display:'flex', gap:10, padding:'8px 0', borderBottom:i<MEAL_PREP_GUIDE.tips.length-1?'1px solid var(--border2)':'none' }}>
            <span style={{ color:'var(--accent)', fontSize:16, flexShrink:0 }}>✓</span>
            <span style={{ fontSize:13, color:'var(--text-dim)', lineHeight:1.5 }}>{tip}</span>
          </div>
        ))}
      </div>
      <div style={{ height:20 }}/>
    </div>
  );
}

export default function RecipeTab() {
  const [view, setView] = useState('list'); // 'list' | recipeKey | 'mealprep'
  const recipeList = Object.entries(RECIPES);

  if (view === 'mealprep') return <MealPrepGuide onBack={()=>setView('list')}/>;
  if (view !== 'list') {
    const recipe = RECIPES[view];
    if (recipe) return <RecipeDetail recipe={recipe} onBack={()=>setView('list')}/>;
  }

  const quickMeals = recipeList.filter(([,r])=>r.tags.includes('15-min'));
  const prepMeals  = recipeList.filter(([,r])=>r.tags.includes('Meal Prep'));
  const allOthers  = recipeList.filter(([,r])=>!r.tags.includes('15-min')&&!r.tags.includes('Meal Prep'));

  return (
    <div className="page fade-in">
      <div style={{ padding:'24px 20px 0' }}>
        <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)', marginBottom:4 }}>Your 7-day plan</div>
        <div style={{ fontFamily:'Bebas Neue', fontSize:44, letterSpacing:1.5, lineHeight:0.95, marginBottom:6 }}>
          RECIPES &<br/><span style={{ color:'var(--accent)' }}>HOW TO COOK</span>
        </div>
        <div style={{ fontSize:13, color:'var(--text-dim)', marginBottom:20, lineHeight:1.5 }}>Every meal from your plan — tap to see ingredients and step-by-step method.</div>
      </div>

      {/* Meal Prep CTA */}
      <div onClick={()=>setView('mealprep')} style={{
        margin:'0 20px 20px', padding:'20px',
        background:'var(--accent)', borderRadius:'var(--radius-xl)',
        cursor:'pointer', display:'flex', justifyContent:'space-between', alignItems:'center',
      }}>
        <div>
          <div style={{ fontFamily:'Bebas Neue', fontSize:26, letterSpacing:1, color:'#000', lineHeight:1 }}>Sunday Meal Prep</div>
          <div style={{ fontSize:12, color:'rgba(0,0,0,0.6)', marginTop:3 }}>60–90 min · sets up your whole week</div>
        </div>
        <span style={{ fontSize:32 }}>📦</span>
      </div>

      {quickMeals.length>0 && <>
        <div style={{ padding:'0 20px', marginBottom:10 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--orange)' }}>⚡ 15-min weeknight meals</div>
        </div>
        {quickMeals.map(([key,recipe])=><RecipeCard key={key} recipe={recipe} onClick={()=>setView(key)}/>)}
      </>}

      {prepMeals.length>0 && <>
        <div style={{ padding:'0 20px', marginTop:8, marginBottom:10 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--accent)' }}>🗓 Meal prep recipes</div>
        </div>
        {prepMeals.map(([key,recipe])=><RecipeCard key={key} recipe={recipe} onClick={()=>setView(key)}/>)}
      </>}

      {allOthers.length>0 && <>
        <div style={{ padding:'0 20px', marginTop:8, marginBottom:10 }}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:'uppercase', color:'var(--text-muted)' }}>All recipes</div>
        </div>
        {allOthers.map(([key,recipe])=><RecipeCard key={key} recipe={recipe} onClick={()=>setView(key)}/>)}
      </>}
      <div style={{ height:20 }}/>
    </div>
  );
}
