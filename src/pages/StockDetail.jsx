import { fe, fn } from '../data/portfolio'

export default function StockDetail({ position, market, onBack, onEdit }) {
  const pos = position;
  const cur = market === "n" ? "₦" : "€";
  const fmtV = market === "n" ? fn : fe;
  const isUp = pos.p >= 0;

  return (
    <div className="fade-up">
      {/* Back button */}
      <button onClick={onBack} style={{ display:"flex", alignItems:"center", gap:6, padding:"12px 0", color:"var(--t2)", fontSize:13, fontWeight:600 }}>
        ← Back
      </button>

      {/* Header */}
      <div className="detail-header">
        <p className="mono" style={{ fontSize:14, fontWeight:600, color:"var(--t2)" }}>{pos.t}</p>
        <p style={{ fontSize:18, fontWeight:800, color:"var(--t1)", marginTop:2 }}>{pos.n}</p>
        <p className="detail-price">{fmtV(pos.v)}</p>
        <p className="detail-change" style={{ color: isUp ? "var(--grn)" : "var(--red)" }}>
          {isUp ? "▲" : "▼"} {isUp ? "+" : ""}{pos.p.toFixed(2)}%
        </p>
      </div>

      {/* Info card */}
      {pos.desc && (
        <div className="card">
          <p style={{ fontSize:10, fontWeight:700, letterSpacing:1.5, textTransform:"uppercase", color:"var(--t3)", marginBottom:6 }}>About</p>
          <p style={{ fontSize:13, color:"var(--t2)", lineHeight:1.6 }}>{pos.desc}</p>
        </div>
      )}

      {/* Details grid */}
      <div style={{ display:"flex", gap:8, marginBottom:10 }}>
        <div className="card" style={{ flex:1, textAlign:"center" }}>
          <p style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"var(--t3)" }}>Market</p>
          <p className="mono" style={{ fontSize:14, fontWeight:700, color:"var(--t1)", marginTop:4 }}>
            {market === "g" ? "🌐 Global" : market === "n" ? "🇳🇬 NGX" : "₿ Crypto"}
          </p>
        </div>
        <div className="card" style={{ flex:1, textAlign:"center" }}>
          <p style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"var(--t3)" }}>Category</p>
          <p style={{ fontSize:14, fontWeight:700, color:"var(--t1)", marginTop:4 }}>{pos.c || pos.cat || "—"}</p>
        </div>
      </div>

      {/* NGX-specific info */}
      {pos.u && (
        <div style={{ display:"flex", gap:8, marginBottom:10 }}>
          <div className="card" style={{ flex:1, textAlign:"center" }}>
            <p style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"var(--t3)" }}>Units Held</p>
            <p className="mono" style={{ fontSize:16, fontWeight:700, color:"var(--t1)", marginTop:4 }}>{pos.u.toLocaleString()}</p>
          </div>
          <div className="card" style={{ flex:1, textAlign:"center" }}>
            <p style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"var(--t3)" }}>Price/Unit</p>
            <p className="mono" style={{ fontSize:16, fontWeight:700, color:"var(--t1)", marginTop:4 }}>₦{pos.pr?.toLocaleString()}</p>
          </div>
        </div>
      )}

      {/* Crypto amount */}
      {pos.a && (
        <div className="card" style={{ textAlign:"center" }}>
          <p style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"var(--t3)" }}>Holdings</p>
          <p className="mono" style={{ fontSize:16, fontWeight:700, color:"var(--t1)", marginTop:4 }}>{pos.a}</p>
        </div>
      )}

      {/* Sector */}
      {pos.sector && (
        <div className="card">
          <p style={{ fontSize:9, fontWeight:700, letterSpacing:1, textTransform:"uppercase", color:"var(--t3)", marginBottom:4 }}>Sector</p>
          <p style={{ fontSize:13, fontWeight:600, color:"var(--t1)" }}>{pos.sector}</p>
        </div>
      )}

      {/* Actions */}
      <div style={{ display:"flex", gap:8, marginTop:8 }}>
        <button onClick={onEdit} className="btn-gold" style={{ flex:1 }}>
          ✏️ Edit Position
        </button>
      </div>

      {/* Thesis reminder */}
      <div className="card" style={{ marginTop:16, borderColor:"var(--pur-d)", background:"var(--pur-d)" }}>
        <p style={{ fontSize:11, fontWeight:700, color:"var(--pur)" }}>💡 Investment Reminder</p>
        <p style={{ fontSize:11, color:"var(--t2)", marginTop:4, lineHeight:1.6 }}>
          Did the business fundamentals change, or just the price? If the thesis is intact, volatility is opportunity.
        </p>
      </div>
    </div>
  );
}
