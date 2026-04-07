import { TRIGGERS, CALENDAR, THESIS, HEALTH, RULES_BUILD, RULES_WEALTH, PIE } from '../data/portfolio'

export default function Insights({ checks, setChecks }) {
  const done = Object.values(checks).filter(Boolean).length;
  const icons = { urgent:"🔴", earnings:"📊", dividend:"💰", recurring:"📅", review:"🔍" };

  return (
    <div>
      {/* Triggers */}
      <p className="section-t fade-up" style={{ marginTop:12 }}>Active Triggers ({TRIGGERS.length})</p>
      {TRIGGERS.map((x, i) => (
        <div key={i} className="card fade-up" style={{ animationDelay:`${i*0.03}s`, display:"flex", justifyContent:"space-between", alignItems:"center", padding:"12px 14px", borderColor:x.s==="earnings"?"rgba(139,92,246,0.12)":"var(--bdr)", background:x.s==="earnings"?"var(--pur-d)":"var(--bg2)" }}>
          <div>
            <p className="ticker" style={{ fontSize:14 }}>{x.t}</p>
            <p className="name" style={{ marginTop:2 }}>{x.ty}</p>
          </div>
          <div style={{ textAlign:"right" }}>
            <p className="mono" style={{ fontSize:13, fontWeight:600, color:"var(--gold)" }}>{x.tg}</p>
            <p style={{ fontSize:8, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:x.s==="earnings"?"var(--pur)":x.s==="watching"?"var(--org)":"var(--t3)", marginTop:2 }}>{x.s}</p>
          </div>
        </div>
      ))}

      {/* Calendar */}
      <p className="section-t">Calendar</p>
      {CALENDAR.map((x, i) => (
        <div key={i} style={{ display:"flex", gap:10, padding:"8px 0", borderBottom:"1px solid var(--bdr2)" }}>
          <span style={{ fontSize:11 }}>{icons[x.ty]||"📅"}</span>
          <span className="mono" style={{ fontSize:9, fontWeight:600, color:"var(--t3)", minWidth:55 }}>{x.d}</span>
          <span style={{ fontSize:11, color:"var(--t2)", flex:1 }}>{x.e}</span>
        </div>
      ))}

      {/* Health Check */}
      <p className="section-t">Monthly Health Check</p>
      <p style={{ fontSize:11, color:"var(--t2)", marginBottom:10 }}>Tap to mark verified.</p>
      {HEALTH.map((q, i) => (
        <div key={i} onClick={() => setChecks(p => ({...p,[i]:!p[i]}))} style={{ display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:"1px solid var(--bdr2)", cursor:"pointer" }}>
          <div style={{ width:20, height:20, borderRadius:6, border:checks[i]?"2px solid var(--grn)":"2px solid var(--t3)", background:checks[i]?"var(--grn-d)":"transparent", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, color:"var(--grn)", flexShrink:0, transition:"all .2s" }}>
            {checks[i] && "✓"}
          </div>
          <span style={{ fontSize:12, color:checks[i]?"var(--t3)":"var(--t1)", textDecoration:checks[i]?"line-through":"none", transition:"all .2s" }}>{q}</span>
        </div>
      ))}
      <div style={{ marginTop:12, padding:10, borderRadius:10, background:"var(--grn-d)", border:"1px solid rgba(16,185,129,0.12)", textAlign:"center", fontSize:13, fontWeight:700, color:"var(--grn)" }}>
        {done} / {HEALTH.length} complete
      </div>

      {/* Thesis */}
      <p className="section-t">10-Step Thesis Test</p>
      <div className="card" style={{ borderColor:"rgba(139,92,246,0.12)" }}>
        <p style={{ fontSize:10, color:"var(--t2)", marginBottom:10 }}>Run before buying ANY stock. No exceptions.</p>
        {THESIS.map((s, i) => (
          <div key={i} style={{ display:"flex", gap:8, padding:"5px 0", borderBottom:i<9?"1px solid var(--bdr2)":"none" }}>
            <span className="mono" style={{ color:"var(--pur)", fontWeight:700, fontSize:11, minWidth:20 }}>{i+1}.</span>
            <span style={{ fontSize:11, color:"var(--t2)" }}>{s}</span>
          </div>
        ))}
      </div>

      {/* Rules */}
      <p className="section-t">Building Phase Rules</p>
      <div className="card" style={{ borderColor:"var(--gold-b)" }}>
        <p style={{ fontSize:9, color:"var(--gold)", fontWeight:700, letterSpacing:1.5, marginBottom:8 }}>ACTIVE — Portfolio under €50K</p>
        {RULES_BUILD.map((r, i) => (
          <div key={i} style={{ display:"flex", gap:8, padding:"6px 0", borderBottom:i<9?"1px solid var(--bdr2)":"none" }}>
            <span style={{ color:"var(--gold)", fontWeight:700, fontSize:11, minWidth:18 }}>{i+1}.</span>
            <span style={{ fontSize:12, color:"var(--t1)" }}>{r}</span>
          </div>
        ))}
      </div>

      <p className="section-t">Wealth Phase Rules</p>
      <div className="card" style={{ opacity:0.4 }}>
        <p style={{ fontSize:9, color:"var(--t3)", fontWeight:700, letterSpacing:1.5, marginBottom:8 }}>LOCKED — Activates at €50K+</p>
        {RULES_WEALTH.map((r, i) => (
          <div key={i} style={{ padding:"5px 0", borderBottom:i<4?"1px solid var(--bdr2)":"none", fontSize:11, color:"var(--t2)" }}>{r}</div>
        ))}
      </div>

      {/* Pie */}
      <p className="section-t">2026 Pie Allocation</p>
      <div className="card">
        <p style={{ fontSize:10, color:"var(--t2)", marginBottom:10 }}>€200/month auto-invest</p>
        {PIE.map((x, i) => (
          <div key={i} style={{ display:"flex", alignItems:"center", gap:8, padding:"4px 0" }}>
            <span className="mono" style={{ fontSize:11, fontWeight:700, color:"var(--t1)", minWidth:44 }}>{x.t}</span>
            <div style={{ flex:1, background:"var(--bg3)", borderRadius:3, height:7, overflow:"hidden" }}>
              <div style={{ width:`${x.w}%`, height:"100%", borderRadius:3, background:x.w>=20?"var(--gold)":x.w>=10?"var(--blu)":"var(--t3)", transition:"width .5s" }} />
            </div>
            <span className="mono" style={{ fontSize:10, color:"var(--t2)", minWidth:28, textAlign:"right" }}>{x.w}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
