import { useState, useMemo } from 'react'
import { compound, fk } from '../data/portfolio'

export default function Compound() {
  const [mo, setMo] = useState(200);
  const [rt, setRt] = useState(12);
  const [yr, setYr] = useState(20);

  const data = useMemo(() => {
    const pts = [];
    for (let y = 0; y <= yr; y++) {
      const cont = mo * 12 * y;
      const inv = y === 0 ? 0 : compound(mo, y, rt/100);
      pts.push({ y, cont, inv, growth: inv - cont });
    }
    return pts;
  }, [mo, rt, yr]);

  const final = data[data.length - 1];
  const maxV = final.inv || 1;
  const chartH = 180;
  const bars = data.filter((_, i) => i % Math.max(1, Math.floor(yr/14)) === 0 || i === yr);

  const milestones = [
    { t:1000, l:"First €1K", e:"🌱" },
    { t:5000, l:"€5K", e:"🌿" },
    { t:10000, l:"€10K", e:"🌳" },
    { t:50000, l:"€50K — wealth phase", e:"💰" },
    { t:100000, l:"Six figures", e:"🏆" },
    { t:500000, l:"Half a million", e:"👑" },
  ];

  return (
    <div>
      <p className="section-t fade-up" style={{ marginTop:12 }}>Compounding Visualiser</p>
      <p className="fade-up s1" style={{ fontSize:12, color:"var(--t2)", marginBottom:14 }}>See how your money grows while you sleep.</p>

      {/* Result banner */}
      <div className="card fade-up s2" style={{ borderColor:"var(--gold-b)", background:`linear-gradient(135deg,var(--gold-d),var(--grn-d))`, borderRadius:18, padding:"22px 18px", textAlign:"center" }}>
        <p className="stat-l">{yr}-YEAR PROJECTION</p>
        <p className="mono" style={{ fontSize:38, fontWeight:900, color:"var(--gold)", marginTop:6 }}>{fk(final.inv)}</p>
        <div style={{ display:"flex", justifyContent:"center", gap:28, marginTop:12 }}>
          <div>
            <p style={{ fontSize:9, color:"var(--t3)", letterSpacing:1 }}>YOU PUT IN</p>
            <p className="mono" style={{ fontSize:14, fontWeight:700, color:"var(--t2)" }}>{fk(final.cont)}</p>
          </div>
          <div>
            <p style={{ fontSize:9, color:"var(--t3)", letterSpacing:1 }}>GROWTH</p>
            <p className="mono" style={{ fontSize:14, fontWeight:700, color:"var(--grn)" }}>{fk(final.growth)}</p>
          </div>
        </div>
        <p style={{ fontSize:11, color:"var(--t2)", marginTop:10 }}>
          Compounding earned <span className="mono" style={{ color:"var(--gold)", fontWeight:700 }}>{final.cont > 0 ? ((final.growth/final.cont)*100).toFixed(0) : 0}%</span> more than you put in
        </p>
      </div>

      {/* Chart */}
      <div className="card fade-up s3" style={{ padding:"16px 12px" }}>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", height:chartH, gap:2, paddingBottom:20, position:"relative" }}>
          {bars.map((d, i) => {
            const h = (d.inv / maxV) * (chartH - 30);
            const ch = (d.cont / maxV) * (chartH - 30);
            return (
              <div key={i} style={{ display:"flex", flexDirection:"column", alignItems:"center", flex:1 }}>
                <div style={{ width:"100%", position:"relative", height:Math.max(h, 2), display:"flex", flexDirection:"column", justifyContent:"flex-end" }}>
                  <div style={{ width:"100%", height:Math.max(h-ch, 0), background:`linear-gradient(180deg,var(--gold),rgba(212,160,18,0.2))`, borderRadius:"4px 4px 0 0", minHeight:h > ch ? 2 : 0 }} />
                  <div style={{ width:"100%", height:Math.max(ch, 1), background:"var(--bg3)", borderRadius:h <= ch ? "4px 4px 0 0" : "0" }} />
                </div>
                <p className="mono" style={{ fontSize:7, color:"var(--t3)", marginTop:3 }}>{d.y}</p>
              </div>
            );
          })}
        </div>
        <div style={{ display:"flex", gap:16, justifyContent:"center", marginTop:4 }}>
          <span style={{ fontSize:9, color:"var(--t3)", display:"flex", alignItems:"center", gap:4 }}>
            <span style={{ width:8, height:8, borderRadius:2, background:"var(--bg3)" }} /> Contributed
          </span>
          <span style={{ fontSize:9, color:"var(--t3)", display:"flex", alignItems:"center", gap:4 }}>
            <span style={{ width:8, height:8, borderRadius:2, background:"var(--gold)" }} /> Compound Growth
          </span>
        </div>
      </div>

      {/* Sliders */}
      {[
        { l:"Monthly Investment", v:mo, s:setMo, mn:10, mx:2000, st:10, f:v=>`€${v}` },
        { l:"Expected Annual Return", v:rt, s:setRt, mn:5, mx:30, st:1, f:v=>`${v}%` },
        { l:"Time Horizon", v:yr, s:setYr, mn:3, mx:40, st:1, f:v=>`${v} years` },
      ].map((x, i) => (
        <div key={i} className="fade-up" style={{ animationDelay:`${0.2+i*0.05}s`, marginBottom:14 }}>
          <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
            <span style={{ fontSize:11, color:"var(--t2)", fontWeight:600 }}>{x.l}</span>
            <span className="mono" style={{ fontSize:13, color:"var(--gold)", fontWeight:700 }}>{x.f(x.v)}</span>
          </div>
          <input type="range" min={x.mn} max={x.mx} step={x.st} value={x.v}
            onChange={e => x.s(Number(e.target.value))}
            style={{ width:"100%", accentColor:"var(--gold)", height:4 }} />
        </div>
      ))}

      {/* Milestones */}
      <div className="card fade-up s5">
        <p className="stat-l" style={{ marginBottom:10 }}>MILESTONE TIMELINE</p>
        {milestones.map((m, i) => {
          let months = 0, bal = 0;
          while (bal < m.t && months < yr * 12) { bal = (bal + mo) * (1 + rt/100/12); months++ }
          const y = Math.floor(months/12), ms = months%12, ok = bal >= m.t;
          return (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 0", borderBottom:i < milestones.length-1 ? "1px solid var(--bdr2)" : "none", opacity:ok?1:0.25, transition:"opacity .3s" }}>
              <span style={{ fontSize:18 }}>{m.e}</span>
              <span style={{ fontSize:12, color:"var(--t1)", flex:1 }}>{m.l}</span>
              <span className="mono" style={{ fontSize:11, fontWeight:600, color:ok?"var(--gold)":"var(--t3)" }}>
                {ok ? `${y}y ${ms}m` : `>${yr}y`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
