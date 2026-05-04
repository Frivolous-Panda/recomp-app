import React from 'react';

const NAV = [
  { id:'food',     label:'Food',    path:'M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10' },
  { id:'cycling',  label:'Ride',    path:'M12 2a2 2 0 110 4 2 2 0 010-4M5.5 20a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM18.5 20a4.5 4.5 0 100-9 4.5 4.5 0 000 9zM12 6l-2 6h4l2-2h2' },
  { id:'workout',  label:'Train',   path:'M6.5 6.5h11M6.5 17.5h11M6.5 12h11M3 6.5h1M3 12h1M3 17.5h1M20 6.5h1M20 12h1M20 17.5h1' },
  { id:'recipes',  label:'Recipes', path:'M15 11h.01M11 15h.01M16 16l-4-8-4 8M12 3a9 9 0 100 18A9 9 0 0012 3z' },
  { id:'grocery',  label:'Shop',    path:'M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0' },
  { id:'habits',   label:'Habits',  path:'M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11' },
  { id:'progress', label:'Stats',   path:'M18 20V10M12 20V4M6 20v-6' },
];

export default function BottomNav({ active, onChange }) {
  return (
    <nav style={{
      position:'fixed', bottom:0, left:0, right:0,
      height:'calc(var(--nav-h) + var(--safe-bottom))',
      background:'rgba(10,10,10,0.96)',
      backdropFilter:'blur(20px)',
      borderTop:'1px solid var(--border2)',
      display:'flex', alignItems:'flex-start', paddingTop:'10px',
      zIndex:100,
    }}>
      {NAV.map(item => {
        const on = active === item.id;
        return (
          <button key={item.id} onClick={() => onChange(item.id)} style={{
            flex:1, display:'flex', flexDirection:'column', alignItems:'center', gap:'4px',
            background:'none', border:'none', cursor:'pointer',
            color: on ? 'var(--accent)' : 'var(--text-muted)',
            padding:'2px 0', transition:'color 0.15s',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              strokeWidth={on ? 2.5 : 1.8} strokeLinecap="round" strokeLinejoin="round">
              <path d={item.path}/>
            </svg>
            <span style={{ fontSize:'9px', fontWeight: on ? 700 : 500, letterSpacing:'0.5px', textTransform:'uppercase' }}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
