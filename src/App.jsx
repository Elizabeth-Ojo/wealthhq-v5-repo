import { useState, useEffect } from 'react'
import { GLOBAL, NGX, CRYPTO, FX, fe, fk, load, save, loadStr, saveStr, TRIGGERS, QUOTES } from './data/portfolio'
import Home from './pages/Home'
import Portfolio from './pages/Portfolio'
import Compound from './pages/Compound'
import Insights from './pages/Insights'
import Discover from './pages/Discover'
import StockDetail from './pages/StockDetail'
import Onboarding from './pages/Onboarding'
import EditModal from './components/EditModal'

export default function App() {
  // Theme
  const [mode, setMode] = useState(() => loadStr("whq_theme","dark"));
  useEffect(() => { document.documentElement.setAttribute("data-theme", mode); saveStr("whq_theme", mode) }, [mode]);

  // Onboarding
  const [boarded, setBoarded] = useState(() => loadStr("whq_ob5","") === "1");
  const completeOB = () => { setBoarded(true); saveStr("whq_ob5","1") };

  // Navigation
  const [tab, setTab] = useState("home");
  const [detail, setDetail] = useState(null); // { position, market }

  // Portfolio state
  const [gP, setGP] = useState(() => load("whq5_g", GLOBAL.map(x=>({...x}))));
  const [nP, setNP] = useState(() => load("whq5_n", NGX.map(x=>({...x}))));
  const [cP, setCP] = useState(() => load("whq5_c", CRYPTO.map(x=>({...x}))));
  useEffect(() => { save("whq5_g",gP); save("whq5_n",nP); save("whq5_c",cP) }, [gP,nP,cP]);

  // Edit modal
  const [editing, setEditing] = useState(null);
  const [checks, setChecks] = useState({});

  // Computed
  const sG = gP.reduce((a,x)=>a+x.v,0);
  const sN = nP.reduce((a,x)=>a+x.v,0);
  const sNE = sN * FX;
  const sC = cP.reduce((a,x)=>a+x.v,0);
  const tot = sG + sNE + sC;
  const posCount = gP.length + nP.length + cP.length;

  // Handlers
  const handleSave = (u) => {
    if(editing.m==="g") setGP(p=>p.map(x=>x.t===u.t?u:x));
    else if(editing.m==="n") setNP(p=>p.map(x=>x.t===u.t?u:x));
    else setCP(p=>p.map(x=>x.t===u.t?u:x));
    setEditing(null);
  };
  const handleDel = (tk) => {
    if(editing.m==="g") setGP(p=>p.filter(x=>x.t!==tk));
    else if(editing.m==="n") setNP(p=>p.filter(x=>x.t!==tk));
    else setCP(p=>p.filter(x=>x.t!==tk));
    setEditing(null);
  };
  const openDetail = (pos, market) => { setDetail({position:pos,market}); setTab("detail") };
  const closeDetail = () => { setDetail(null); setTab("portfolio") };

  // Search across all positions
  const allPositions = [
    ...gP.map(x=>({...x,market:"g"})),
    ...nP.map(x=>({...x,market:"n"})),
    ...cP.map(x=>({...x,market:"c"})),
  ];

  if (!boarded) return <Onboarding onComplete={completeOB} />;

  const navItems = [
    { id:"home", icon:"🏠", label:"Home" },
    { id:"portfolio", icon:"📊", label:"Invest" },
    { id:"compound", icon:"🌱", label:"Grow" },
    { id:"insights", icon:"⚡", label:"Insights" },
    { id:"discover", icon:"📚", label:"Learn" },
  ];

  return (
    <div style={{ maxWidth:"var(--max-w)", margin:"0 auto", minHeight:"100vh", paddingBottom:72 }}>
      {/* Edit Modal */}
      {editing && <EditModal position={editing.position} currency={editing.m==="n"?"₦":"€"} onSave={handleSave} onClose={()=>setEditing(null)} onDelete={handleDel} />}

      {/* Header */}
      <header className="fade-up" style={{ padding:"14px 16px 0", display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontSize:22, fontWeight:900, color:"var(--t1)" }}>
            <span style={{ color:"var(--gold)" }}>W</span>ealth<span style={{ color:"var(--gold)" }}>HQ</span>
          </span>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <button onClick={() => setMode(m => m==="dark"?"light":"dark")} style={{ fontSize:16, padding:"4px 8px", borderRadius:8, background:"var(--bg2)", border:"1px solid var(--bdr)" }}>
            {mode==="dark"?"☀️":"🌙"}
          </button>
          <div style={{ background:"var(--gold-d)", border:"1px solid var(--gold-b)", borderRadius:8, padding:"4px 10px", fontSize:10, fontWeight:700, color:"var(--gold)" }}>
            🚀 Building
          </div>
        </div>
      </header>

      {/* Pages */}
      <main style={{ padding:"0 16px" }}>
        {tab==="home" && <Home tot={tot} sG={sG} sN={sN} sNE={sNE} sC={sC} posCount={posCount} mode={mode} setTab={setTab} />}
        {tab==="portfolio" && <Portfolio gP={gP} nP={nP} cP={cP} sG={sG} sN={sN} sNE={sNE} sC={sC} tot={tot} setEditing={setEditing} openDetail={openDetail} allPositions={allPositions} />}
        {tab==="compound" && <Compound />}
        {tab==="insights" && <Insights checks={checks} setChecks={setChecks} />}
        {tab==="discover" && <Discover />}
        {tab==="detail" && detail && <StockDetail position={detail.position} market={detail.market} onBack={closeDetail} onEdit={()=>setEditing({position:detail.position,m:detail.market})} />}
      </main>

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        {navItems.map(n => (
          <button key={n.id} className={`nav-btn ${tab===n.id?"on":""}`} onClick={() => setTab(n.id)}>
            <span className="nav-icon">{n.icon}</span>
            <span className="nav-label">{n.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
}
