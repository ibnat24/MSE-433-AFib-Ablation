import { useState } from "react";
import { PATIENTS } from "../data";
import { computeRisk, computeTSP, tspPredText, riskLevel, levelColor, levelBg, schedSlot, schedTime } from "../utils";
import { Card, CardTitle, Pill, RiskBar, Insight, SectionLabel, Grid } from "./ui";

function RfRow({ label, value, level, pillText }) {
  return (
    <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between",
      padding:"8px 0", borderBottom:"1px solid var(--border)", fontSize:13 }}>
      <span style={{ color:"var(--text2)" }}>{label}</span>
      <div style={{ display:"flex", alignItems:"center", gap:8 }}>
        <span style={{ fontFamily:"'DM Mono',monospace", fontSize:12, color:"var(--text)" }}>{value}</span>
        <Pill level={level}>{pillText}</Pill>
      </div>
    </div>
  );
}

function SliderRow({ label, min, max, step, value, onInput, display }) {
  return (
    <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
      <label style={{ fontSize:12, color:"var(--text2)", minWidth:165 }}>{label}</label>
      <input type="range" min={min} max={max} step={step} value={value}
        onInput={onInput} onChange={onInput} style={{ flex:1, accentColor:"var(--blue)" }} />
      <span style={{ fontSize:12, fontFamily:"'DM Mono',monospace", color:"var(--text)", minWidth:50, textAlign:"right" }}>{display}</span>
    </div>
  );
}

export default function RiskPanel({ patients }) {
  const allPatients = patients || PATIENTS;
  const [ptIdx, setPtIdx] = useState(0);
  const pt = allPatients[ptIdx] || allPatients[0];

  const [fo, setFo] = useState(pt?.fo ?? 2.5);
  const [sa, setSa] = useState(pt?.sa ?? 70);
  const [la, setLa] = useState(pt?.la ?? 40);
  const [prior, setPrior] = useState(pt?.prior ? "1" : "0");
  const [afib, setAfib] = useState(pt?.afib ?? "Paroxysmal");

  function loadPatient(i) {
    const p = allPatients[i];
    setPtIdx(i);
    setFo(p.fo ?? 2.5);
    setSa(p.sa ?? 70);
    setLa(p.la ?? 40);
    setPrior(p.prior ? "1" : "0");
    setAfib(p.afib ?? "Paroxysmal");
  }

  const score = computeRisk(fo, sa, la, prior === "1", afib);
  const rLevel = riskLevel(score);
  const tspLevel = computeTSP(fo, sa, prior === "1");

  const foLevel = fo > 3.5 ? "High" : fo > 2 ? "mod" : "Low";
  const saLevel = sa > 85 ? "High" : "Low";
  const laLevel = la > 50 ? "High" : la > 42 ? "mod" : "Low";

  const tspInsight = {
    High:   { level:"High",   title:"Difficult TSP anticipated",        body:"Thick fossa ovalis or unusual septal angle detected. Recommend: first case of day, most experienced physician, RF needle + ICE echo ready before incision." },
    Medium: { level:"Medium", title:"Moderate TSP difficulty expected",  body:"Fossa ovalis slightly thickened. Standard needle approach with ICE guidance on standby. Schedule as 2nd case." },
    Low:    { level:"Low",    title:"Standard TSP expected",             body:"Normal septal anatomy detected. Routine approach. No special preparation needed." },
  }[tspLevel];

  return (
    <div>
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:16 }}>
        <label style={{ fontSize:13, color:"var(--text2)" }}>Patient</label>
        <select value={ptIdx} onChange={e => loadPatient(Number(e.target.value))} style={{
          background:"var(--bg3)", border:"1px solid var(--border2)", color:"var(--text)",
          fontFamily:"'DM Sans',sans-serif", fontSize:13, padding:"7px 12px", borderRadius:8, cursor:"pointer"
        }}>
          {allPatients.map((p, i) => (
            <option key={i} value={i}>{p.id} — {p.name}, {p.age} · {p.time || "—"}</option>
          ))}
        </select>
      </div>

      <Grid cols={2}>
        <Card>
          <CardTitle>Composite procedure risk</CardTitle>
          <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:4 }}>
            <span style={{ fontSize:48, fontWeight:300, fontFamily:"'DM Mono',monospace", color:levelColor(rLevel), lineHeight:1 }}>{score}</span>
            <Pill level={rLevel}>{rLevel}</Pill>
          </div>
          <RiskBar pct={score} level={rLevel} style={{ margin:"10px 0 6px" }} />
          <div style={{ fontSize:11, color:"var(--text3)", marginBottom:16 }}>Score out of 100 · anatomical + clinical factors</div>

          <CardTitle>Risk factors</CardTitle>
          <RfRow label="Fossa ovalis thickness" value={`${parseFloat(fo).toFixed(1)} mm`} level={foLevel} pillText={foLevel === "High" ? "high" : foLevel === "mod" ? "elevated" : "normal"} />
          <RfRow label="Septal angle" value={`${sa}°`} level={saLevel} pillText={sa > 85 ? "difficult" : "normal"} />
          <RfRow label="Left atrial diameter" value={`${la} mm`} level={laLevel} pillText={laLevel === "High" ? "enlarged" : laLevel === "mod" ? "borderline" : "normal"} />
          <RfRow label="AFib type" value={afib} level={afib === "Persistent" ? "mod" : "Low"} pillText={afib === "Persistent" ? "higher risk" : "lower risk"} />
          <RfRow label="Prior ablation" value={prior === "1" ? "Yes" : "No"} level={prior === "1" ? "High" : "Low"} pillText={prior === "1" ? "redo case" : "first time"} />
        </Card>

        <Card>
          <CardTitle>TSP difficulty prediction</CardTitle>
          <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:4 }}>
            <span style={{ fontSize:36, fontWeight:300, fontFamily:"'DM Mono',monospace", color:levelColor(tspLevel), lineHeight:1 }}>{tspLevel}</span>
            <span style={{ fontSize:13, color:"var(--text2)" }}>Predicted: <strong style={{ color:"var(--text)" }}>{tspPredText(tspLevel)}</strong></span>
          </div>
          <RiskBar pct={tspLevel==="High"?85:tspLevel==="Medium"?52:22} level={tspLevel} style={{ margin:"10px 0 6px" }} />

          <SectionLabel style={{ marginTop:16 }}>TEE ultrasound inputs</SectionLabel>
          <SliderRow label="Fossa ovalis thickness (mm)" min={1} max={6} step={0.1} value={fo} onInput={e => setFo(parseFloat(e.target.value))} display={`${parseFloat(fo).toFixed(1)} mm`} />
          <SliderRow label="Septal angle (°)" min={40} max={110} step={1} value={sa} onInput={e => setSa(Number(e.target.value))} display={`${sa}°`} />
          <SliderRow label="Left atrial diameter (mm)" min={30} max={65} step={1} value={la} onInput={e => setLa(Number(e.target.value))} display={`${la} mm`} />

          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
            <label style={{ fontSize:12, color:"var(--text2)", minWidth:165 }}>Prior ablation</label>
            <select value={prior} onChange={e => setPrior(e.target.value)} style={{ flex:1, background:"var(--bg3)", border:"1px solid var(--border2)", color:"var(--text)", fontFamily:"'DM Sans',sans-serif", fontSize:12, padding:"5px 10px", borderRadius:8 }}>
              <option value="0">No (first time)</option>
              <option value="1">Yes (redo)</option>
            </select>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
            <label style={{ fontSize:12, color:"var(--text2)", minWidth:165 }}>AFib type</label>
            <select value={afib} onChange={e => setAfib(e.target.value)} style={{ flex:1, background:"var(--bg3)", border:"1px solid var(--border2)", color:"var(--text)", fontFamily:"'DM Sans',sans-serif", fontSize:12, padding:"5px 10px", borderRadius:8 }}>
              <option value="Paroxysmal">Paroxysmal</option>
              <option value="Persistent">Persistent</option>
            </select>
          </div>
          <Insight level={tspInsight.level} title={tspInsight.title} body={tspInsight.body} style={{ marginBottom:0 }} />
        </Card>
      </Grid>

      <Card>
        <CardTitle>Scheduling recommendation</CardTitle>
        <Grid cols={3} gap={12}>
          <Insight level="Low" title="Case slot" body={schedSlot(score)} style={{ marginBottom:0 }} />
          <Insight level="Low" title="Physician match" body="Dr. A preferred — avg TSP 4.2 min, lowest variability for this complexity tier." style={{ marginBottom:0 }} />
          <Insight level="mod" title="Time estimate" body={schedTime(score)} style={{ marginBottom:0 }} />
        </Grid>
      </Card>
    </div>
  );
}