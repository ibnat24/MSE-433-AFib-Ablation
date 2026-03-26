import { useState } from "react";
import RiskPanel from "./components/RiskPanel";
import LivePanel from "./components/LivePanel";
import AudioPanel from "./components/AudioPanel";
import HistoryPanel from "./components/HistoryPanel";
import IntakePanel from "./components/IntakePanel";
import { PATIENTS } from "./data";

const NAV = [
  { id:"intake",  label:"Patient intake",  icon:"M12 4v16m8-8H4" },
  { id:"risk",    label:"Risk assessment", icon:"M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { id:"live",    label:"Live monitor",    icon:"M3 7h3l2-4 3 8 2-4 2 4h3" },
  { id:"audio",   label:"Audio insights",  icon:"M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" },
  { id:"history", label:"Case history",    icon:"M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
];

const PANEL_LABELS = {
  intake:  "Patient intake",
  risk:    "Patient risk assessment",
  live:    "Live case monitor",
  audio:   "Audio insights",
  history: "Case history",
};

function NavIcon({ d }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink:0 }}>
      <path d={d} />
    </svg>
  );
}

export default function App() {
  const [panel, setPanel] = useState("intake");
  const [patients, setPatients] = useState(PATIENTS);

  function handleNewPatient(pt) {
    const newPt = {
      id: pt.mrn || `PT-${Date.now()}`,
      name: pt.name,
      age: pt.age,
      time: pt.scheduledTime,
      fo: pt.fo,
      sa: pt.sa,
      la: pt.la,
      prior: pt.prior,
      afib: pt.afib,
      bmi: pt.bmi,
    };
    setPatients(prev => [...prev, newPt]);
  }

  return (
    <div style={{ display:"flex", height:"100vh", overflow:"hidden" }}>

      {/* Sidebar */}
      <aside style={{ width:220, minWidth:220, background:"var(--bg2)", borderRight:"1px solid var(--border)",
        display:"flex", flexDirection:"column", padding:"20px 0" }}>

        <div style={{ padding:"0 20px 20px", borderBottom:"1px solid var(--border)", marginBottom:12 }}>
          <div style={{ width:32, height:32, background:"var(--blue)", borderRadius:8, display:"flex",
            alignItems:"center", justifyContent:"center", fontSize:14, fontWeight:500,
            color:"#fff", marginBottom:8 }}>EP</div>
          <div style={{ fontSize:13, fontWeight:500, color:"var(--text)" }}>EP Lab Intelligence</div>
          <div style={{ fontSize:11, color:"var(--text2)" }}>WRHN · Waterloo</div>
        </div>

        <div style={{ fontSize:10, fontWeight:500, color:"var(--text3)", textTransform:"uppercase",
          letterSpacing:"0.08em", padding:"8px 20px 4px" }}>Workflow</div>

        {NAV.map(n => (
          <button key={n.id} onClick={() => setPanel(n.id)} style={{
            display:"flex", alignItems:"center", gap:10, padding:"8px 20px",
            fontSize:13, cursor:"pointer", width:"100%", textAlign:"left",
            background: panel===n.id ? "var(--blue-bg)" : "transparent",
            color: panel===n.id ? "var(--blue)" : "var(--text2)",
            borderLeft: panel===n.id ? "2px solid var(--blue)" : "2px solid transparent",
            border:"none", transition:"all 0.15s", fontFamily:"'DM Sans',sans-serif",
          }}>
            <NavIcon d={n.icon} />
            {n.label}
            {n.id === "intake" && patients.length > PATIENTS.length && (
              <span style={{ marginLeft:"auto", fontSize:10, background:"var(--green-bg)",
                color:"var(--green)", padding:"1px 7px", borderRadius:10 }}>
                {patients.length - PATIENTS.length} new
              </span>
            )}
          </button>
        ))}

        <div style={{ marginTop:"auto", padding:"16px 20px", borderTop:"1px solid var(--border)" }}>
          <div style={{ fontSize:12, color:"var(--text2)", display:"flex", alignItems:"center", gap:6 }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"var(--green)",
              display:"inline-block", animation:"pulse 2s infinite" }} />
            System live · {patients.length} patients
          </div>
          <div style={{ fontSize:11, color:"var(--text3)", marginTop:4 }}>EP Lab A · Dr. A on call</div>
        </div>
        <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.35}}`}</style>
      </aside>

      {/* Main */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* Topbar */}
        <div style={{ background:"var(--bg2)", borderBottom:"1px solid var(--border)",
          padding:"14px 24px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <div>
            <div style={{ fontSize:15, fontWeight:500, color:"var(--text)" }}>{PANEL_LABELS[panel]}</div>
            <div style={{ fontSize:12, color:"var(--text2)" }}>Tuesday, March 26, 2026 · EP Lab A</div>
          </div>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            {[
              [`${patients.length} patients today`, "var(--green)", "var(--green-bg)"],
              ["Dr. A on call", "var(--blue)", "var(--blue-bg)"],
              ...(panel === "live" ? [["● LIVE", "var(--red)", "var(--red-bg)"]] : [])
            ].map(([t, c, bg]) => (
              <span key={t} style={{ fontSize:11, fontWeight:500, padding:"3px 10px",
                borderRadius:20, background:bg, color:c }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Content */}
        <div style={{ flex:1, overflowY:"auto", padding:24 }}>
          {panel === "intake"  && <IntakePanel onSubmit={handleNewPatient} />}
          {panel === "risk"    && <RiskPanel patients={patients} />}
          {panel === "live"    && <LivePanel />}
          {panel === "audio"   && <AudioPanel />}
          {panel === "history" && <HistoryPanel />}
        </div>
      </div>
    </div>
  );
}