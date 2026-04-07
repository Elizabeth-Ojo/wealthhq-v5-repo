import { useState, useEffect, useRef } from 'react'

export default function EditModal({ position, currency, onSave, onClose, onDelete }) {
  const [v, setV] = useState(String(position.v));
  const [pl, setPl] = useState(String(position.p));
  const [units, setUnits] = useState(position.u ? String(position.u) : "");
  const [price, setPrice] = useState(position.pr ? String(position.pr) : "");
  const ref = useRef(null);

  useEffect(() => { setTimeout(() => ref.current?.focus(), 150) }, []);

  const handleSave = () => {
    const u = { ...position, v: parseFloat(v) || 0, p: parseFloat(pl) || 0 };
    if (units) u.u = parseFloat(units);
    if (price) u.pr = parseFloat(price);
    onSave(u);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
          <div>
            <p className="mono" style={{ fontSize:22, fontWeight:800, color:"var(--t1)" }}>{position.t}</p>
            <p style={{ fontSize:12, color:"var(--t3)", marginTop:2 }}>{position.n}</p>
          </div>
          <button onClick={onClose} style={{ width:36, height:36, borderRadius:10, background:"var(--bg3)", color:"var(--t2)", fontSize:18, display:"flex", alignItems:"center", justifyContent:"center" }}>
            ✕
          </button>
        </div>

        {/* Value */}
        <label className="modal-label">Value ({currency})</label>
        <input ref={ref} type="number" step="0.01" className="modal-input mono" value={v} onChange={e => setV(e.target.value)} style={{ color:"var(--gold)", fontSize:18, fontWeight:700 }} />

        {/* P/L */}
        <label className="modal-label">P/L (%)</label>
        <input type="number" step="0.01" className="modal-input mono" value={pl} onChange={e => setPl(e.target.value)} style={{ color: parseFloat(pl) >= 0 ? "var(--grn)" : "var(--red)" }} />

        {/* NGX fields */}
        {position.u !== undefined && (
          <div style={{ display:"flex", gap:8, marginBottom:12 }}>
            <div style={{ flex:1 }}>
              <label className="modal-label">Units</label>
              <input type="number" className="modal-input mono" value={units} onChange={e => setUnits(e.target.value)} style={{ marginBottom:0 }} />
            </div>
            <div style={{ flex:1 }}>
              <label className="modal-label">Price ({currency})</label>
              <input type="number" step="0.01" className="modal-input mono" value={price} onChange={e => setPrice(e.target.value)} style={{ marginBottom:0 }} />
            </div>
          </div>
        )}

        {/* Actions */}
        <div style={{ display:"flex", gap:8, marginTop:8 }}>
          <button onClick={handleSave} className="btn-gold" style={{ flex:1 }}>Save</button>
          <button onClick={() => onDelete(position.t)} className="btn-red">Delete</button>
        </div>
      </div>
    </div>
  );
}
