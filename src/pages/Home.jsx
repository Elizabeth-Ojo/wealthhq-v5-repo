import { QUOTES, CALENDAR, fe, fk } from '../data/portfolio'

export default function Home({ tot, sG, sN, sNE, sC, posCount, mode, setTab }) {
  const quote = QUOTES[Math.floor(Date.now()/86400000) % QUOTES.length];
  const urgent = CALENDAR.filter(x => x.ty==="urgent" || x.ty==="earnings").slice(0,4);
  const pct = Math.min((tot/50000)*100, 100);
  const icons = { urgent:"🔴", earnings:"📊", dividend:"💰", recurring:"📅", review:"🔍" };

  return (
    <div>
      {/* Quote */}
      <div className="card fade-up" style={{ borderColor:"var(--gold-b)", background:"var(--gold-d)", marginTop:12 }}>
        <p style={{ fontSize:12, color:"var(--t1)", lineHeight:1.6, fontStyle:"italic" }}>"{quote.q}"</p>
        <p style={{ fontSize:10, color:"var(--t3)", marginTop:4 }}>— {quote.a}</p>
      </div>

      {/* Wealth banner */}
      <div className="card fade-up s1" style={{ borderColor:"var(--gold-b)", background:`linear-gradient(145deg,var(--gold-d),var(--pur-d))`, borderRadius:18, padding:"22px 18px" }}>
        <p className="stat-l">TOTAL WEALTH</p>
        <p className="mono" style={{ fontSize:34, fontWeight:900, color:"var(--gold)", marginTop:4, letterSpacing:-1 }}>{fe(tot)}</p>
        <p style={{ fontSize:11, color:"var(--t2)", marginTop:6 }}>{posCount} positions across 3 markets</p>
        <div style={{ marginTop:14 }}>
          <div style={{ display:"flex", justifyContent:"space-between", fontSize:9, color:"var(--t3)", marginBottom:4 }}>
            <span>€0</span><span style={{ color:"var(--gold)", fontWeight:700 }}>€50K target</span>
          </div>
          <div className="progress-track"><div className="progress-fill" style={{ width:`${pct}%` }} /></div>
          <p style={{ fontSize:9, color:"var(--t3)", marginTop:4, textAlign:"center" }}>{pct.toFixed(1)}% to wealth phase</p>
        </div>
      </div>

      {/* Market cards */}
      <div className="fade-up s2" style={{ display:"flex", gap:8, marginTop:4 }}>
        {[
          { l:"Global", ic:"🌐", v:fk(sG), s:`${((sG/tot)*100).toFixed(0)}%`, cl:"var(--blu)" },
          { l:"Nigeria", ic:"🇳🇬", v:fk(sN,"₦"), s:`≈${fe(sNE)}`, cl:"var(--grn)" },
          { l:"Crypto", ic:"₿", v:fe(sC), s:`${((sC/tot)*100).toFixed(0)}%`, cl:"var(--org)" },
        ].map((x,i) => (
          <div key={i} className="stat-card" onClick={() => setTab("portfolio")} style={{ cursor:"pointer" }}>
            <div style={{ display:"flex", alignItems:"center", gap:4, marginBottom:4 }}>
              <span style={{ fontSize:12 }}>{x.ic}</span>
              <span className="stat-l">{x.l}</span>
            </div>
            <p className="stat-v" style={{ color:x.cl }}>{x.v}</p>
            <p style={{ fontSize:8, color:"var(--t3)", marginTop:2 }}>{x.s}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="fade-up s3" style={{ display:"flex", gap:8, marginTop:12 }}>
        {[
          { label:"Compound", icon:"🌱", tab:"compound" },
          { label:"Learn", icon:"📚", tab:"discover" },
          { label:"Check Health", icon:"💚", tab:"insights" },
        ].map(x => (
          <button key={x.tab} onClick={() => setTab(x.tab)} className="card" style={{ flex:1, textAlign:"center", cursor:"pointer", padding:"14px 8px" }}>
            <span style={{ fontSize:20, display:"block" }}>{x.icon}</span>
            <span style={{ fontSize:10, fontWeight:600, color:"var(--t2)", marginTop:4, display:"block" }}>{x.label}</span>
          </button>
        ))}
      </div>

      {/* Upcoming */}
      <p className="section-t fade-up s4">Upcoming</p>
      {urgent.map((x,i) => (
        <div key={i} className="fade-up" style={{ animationDelay:`${0.25+i*0.05}s`, display:"flex", alignItems:"center", gap:10, padding:"9px 0", borderBottom:"1px solid var(--bdr2)" }}>
          <span style={{ fontSize:12 }}>{icons[x.ty]||"📅"}</span>
          <span style={{ fontSize:11, color:"var(--t1)", flex:1 }}>{x.e}</span>
          <span className="mono" style={{ fontSize:9, fontWeight:600, color:"var(--t3)" }}>{x.d}</span>
        </div>
      ))}

      {/* Footer tagline */}
      <p style={{ textAlign:"center", fontSize:9, color:"var(--t4)", marginTop:24, letterSpacing:1 }}>
        Small amounts. Consistent action. Generational wealth.
      </p>
    </div>
  );
}
