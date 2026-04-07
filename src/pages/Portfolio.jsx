import { useState, useMemo } from 'react'
import { fe, fn, fk, grp, CATS } from '../data/portfolio'

const PL = ({ v }) => <span className={v >= 0 ? "pl-g" : "pl-r"}>{v >= 0 ? "+" : ""}{v.toFixed(2)}%</span>;

export default function Portfolio({ gP, nP, cP, sG, sN, sNE, sC, tot, setEditing, openDetail, allPositions }) {
  const [mkt, setMkt] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    if (!search.trim()) return null;
    const q = search.toLowerCase();
    return allPositions.filter(x => x.t.toLowerCase().includes(q) || x.n.toLowerCase().includes(q));
  }, [search, allPositions]);

  const gC = grp(gP, "c"), nC = grp(nP, "c");

  const Row = ({ pos, market, showUnits }) => (
    <div className="pos-row" onClick={() => openDetail(pos, market)}>
      <div>
        <p className="ticker">{pos.t}</p>
        <p className="name">{pos.n}</p>
        {showUnits && pos.u && <p className="sub">{pos.u.toLocaleString()} units @ ₦{pos.pr?.toLocaleString()}</p>}
        {pos.a && !showUnits && <p className="sub">{pos.a}</p>}
      </div>
      <div style={{ textAlign:"right" }}>
        <p className="val">{market==="n" ? fn(pos.v) : fe(pos.v)}</p>
        <PL v={pos.p} />
      </div>
    </div>
  );

  // Search results view
  if (filtered) {
    return (
      <div>
        <div className="search-wrap fade-up" style={{ marginTop:12 }}>
          <span className="search-icon">🔍</span>
          <input className="search-input" placeholder="Search stocks, ETFs, crypto..." value={search} onChange={e => setSearch(e.target.value)} autoFocus />
        </div>
        <p style={{ fontSize:11, color:"var(--t2)", marginBottom:8 }}>{filtered.length} result{filtered.length!==1?"s":""}</p>
        {filtered.map(pos => <Row key={pos.t+pos.market} pos={pos} market={pos.market} showUnits={pos.market==="n"} />)}
        {filtered.length===0 && <p style={{ fontSize:13, color:"var(--t3)", textAlign:"center", marginTop:40 }}>No positions match "{search}"</p>}
      </div>
    );
  }

  return (
    <div>
      {/* Search */}
      <div className="search-wrap fade-up" style={{ marginTop:12 }}>
        <span className="search-icon">🔍</span>
        <input className="search-input" placeholder="Search stocks, ETFs, crypto..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Market filter */}
      <div className="pill-row fade-up s1">
        {["all","global","ngx","crypto"].map(f => (
          <button key={f} className={`pill ${mkt===f?"on":""}`} onClick={() => setMkt(f)}>
            {f==="all"?"All Markets":f==="global"?"🌐 Global":f==="ngx"?"🇳🇬 NGX":"₿ Crypto"}
          </button>
        ))}
      </div>
      <p style={{ fontSize:9, color:"var(--t3)", textAlign:"center", marginBottom:8 }}>Tap position for details · Long press to edit</p>

      {/* Global */}
      {(mkt==="all"||mkt==="global") && <>
        <p className="section-t">🌐 Global — {fe(sG)}</p>
        {Object.entries(gC).map(([cat, items]) => (
          <div key={cat}>
            <p className="cat-h" style={{ color:CATS[cat]||"var(--t3)" }}>{cat} · {fe(items.reduce((a,x)=>a+x.v,0))}</p>
            {items.sort((a,b)=>b.v-a.v).map(x => <Row key={x.t} pos={x} market="g" />)}
          </div>
        ))}
      </>}

      {/* NGX */}
      {(mkt==="all"||mkt==="ngx") && <>
        <p className="section-t">🇳🇬 Nigeria — {fn(sN)}</p>
        {Object.entries(nC).map(([cat, items]) => (
          <div key={cat}>
            <p className="cat-h" style={{ color:CATS[cat]||"var(--t3)" }}>{cat}</p>
            {items.sort((a,b)=>b.v-a.v).map(x => <Row key={x.t} pos={x} market="n" showUnits />)}
          </div>
        ))}
      </>}

      {/* Crypto */}
      {(mkt==="all"||mkt==="crypto") && <>
        <p className="section-t">₿ Crypto — {fe(sC)}</p>
        {cP.map(x => <Row key={x.t} pos={x} market="c" />)}
      </>}
    </div>
  );
}
