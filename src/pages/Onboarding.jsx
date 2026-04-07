import { useState } from 'react'

const steps = [
  { emoji:"🌍", title:"Your wealth, unified", body:"Nigerian stocks, global markets, and crypto — one dashboard. No more juggling three apps.", clr:"var(--gold)" },
  { emoji:"📈", title:"Small amounts compound into fortunes", body:"₦10,000 monthly at 20% becomes ₦9.5 million in 10 years. Start where you are. The math is on your side.", clr:"var(--grn)" },
  { emoji:"🤖", title:"AI-powered investment decisions", body:"Run any stock through a 10-step thesis test before buying. No more FOMO. No more guessing.", clr:"var(--pur)" },
];

export default function Onboarding({ onComplete }) {
  const [step, setStep] = useState(0);
  const s = steps[step];

  return (
    <div style={{ background:"var(--bg)", minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", padding:32, textAlign:"center" }}>
      <div key={step} className="fade-up" style={{ fontSize:72, marginBottom:28 }}>{s.emoji}</div>
      <h1 key={step+"t"} className="fade-up s1" style={{ fontSize:28, fontWeight:800, color:"var(--t1)", marginBottom:12, lineHeight:1.2, maxWidth:300 }}>{s.title}</h1>
      <p key={step+"b"} className="fade-up s2" style={{ fontSize:15, color:"var(--t2)", lineHeight:1.7, maxWidth:320, marginBottom:44 }}>{s.body}</p>
      <div style={{ display:"flex", gap:8, marginBottom:36 }}>
        {steps.map((_,i) => <div key={i} style={{ width:i===step?28:8, height:8, borderRadius:4, background:i===step?s.clr:"var(--bdr)", transition:"all .3s" }} />)}
      </div>
      <button onClick={() => step<2 ? setStep(step+1) : onComplete()} className="btn-gold" style={{ maxWidth:320, borderRadius:14 }}>
        {step===2 ? "Start Building Wealth" : "Continue"}
      </button>
      {step<2 && <button onClick={onComplete} style={{ marginTop:16, color:"var(--t3)", fontSize:13 }}>Skip intro</button>}
    </div>
  );
}
