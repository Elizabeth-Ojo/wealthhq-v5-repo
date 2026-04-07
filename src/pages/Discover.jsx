import { useState } from 'react'
import { DISCOVER } from '../data/portfolio'

export default function Discover() {
  const [filter, setFilter] = useState("all");
  const items = filter === "all" ? DISCOVER : DISCOVER.filter(x => x.cat === filter);

  return (
    <div>
      <p className="section-t fade-up" style={{ marginTop:12 }}>Learn & Grow</p>
      <p className="fade-up s1" style={{ fontSize:12, color:"var(--t2)", marginBottom:14 }}>
        Knowledge is the compound interest of investing. The more you learn, the better your returns.
      </p>

      {/* Filter */}
      <div className="pill-row fade-up s2">
        {[
          { id:"all", label:"All" },
          { id:"learn", label:"📖 Articles" },
          { id:"tools", label:"🛠 Tools" },
        ].map(f => (
          <button key={f.id} className={`pill ${filter===f.id?"on":""}`} onClick={() => setFilter(f.id)}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Content cards */}
      {items.map((item, i) => (
        <div key={i} className="discover-card fade-up" style={{ animationDelay:`${0.1 + i * 0.04}s` }}>
          <span className="discover-emoji">{item.emoji}</span>
          <div style={{ flex:1 }}>
            <p className="discover-title">{item.title}</p>
            <p className="discover-desc">{item.desc}</p>
            <p className="discover-tag">{item.tag}</p>
          </div>
        </div>
      ))}

      {/* Coming soon */}
      <div className="card" style={{ marginTop:16, textAlign:"center", borderStyle:"dashed" }}>
        <p style={{ fontSize:24, marginBottom:8 }}>🎓</p>
        <p style={{ fontSize:13, fontWeight:700, color:"var(--t1)" }}>Courses Coming Soon</p>
        <p style={{ fontSize:11, color:"var(--t2)", marginTop:4, lineHeight:1.6 }}>
          Video courses on Nigerian stock investing, global ETF strategies, and crypto fundamentals. Built by investors, for investors.
        </p>
        <p style={{ fontSize:9, color:"var(--gold)", fontWeight:700, letterSpacing:1, textTransform:"uppercase", marginTop:8 }}>Launching Q3 2026</p>
      </div>

      {/* Patterns section */}
      <p className="section-t" style={{ marginTop:20 }}>Investment Patterns</p>

      <div className="card" style={{ borderColor:"var(--gold-b)" }}>
        <p style={{ fontSize:13, fontWeight:700, color:"var(--gold)", marginBottom:6 }}>⚡ Cheap → Explosive</p>
        <p style={{ fontSize:11, color:"var(--t2)", lineHeight:1.7 }}>
          PLTR went from $6 to $180. The business was always strong — the market just hadn't figured it out. Entry price was everything. Look for companies with strong fundamentals trading at depressed valuations due to market sentiment, not business deterioration.
        </p>
      </div>

      <div className="card" style={{ borderColor:"rgba(59,130,246,0.15)" }}>
        <p style={{ fontSize:13, fontWeight:700, color:"var(--blu)", marginBottom:6 }}>💎 Bleed → Recovery</p>
        <p style={{ fontSize:11, color:"var(--t2)", lineHeight:1.7 }}>
          NVDA dropped 66% then gained 800%. The thesis never broke — the price just bled. Holding through the pain was the edge. When the market overreacts to macro noise while the business keeps executing, that's your signal to hold or add.
        </p>
      </div>

      <div className="card" style={{ borderColor:"rgba(239,68,68,0.12)" }}>
        <p style={{ fontSize:13, fontWeight:700, color:"var(--red)", marginBottom:6 }}>🚫 Perfection Trap</p>
        <p style={{ fontSize:11, color:"var(--t2)", lineHeight:1.7 }}>
          Cisco grew revenue 4x over 20 years. Stock went nowhere because people overpaid at the peak. Entry price determines returns — a great company at a terrible price is a terrible investment. Always check what's priced in.
        </p>
      </div>

      {/* Footer */}
      <p style={{ textAlign:"center", fontSize:9, color:"var(--t4)", marginTop:24, letterSpacing:1, marginBottom:8 }}>
        "The best investment you can make is in yourself." — Warren Buffett
      </p>
    </div>
  );
}
