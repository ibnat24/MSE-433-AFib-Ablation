import { useState, useMemo } from "react";
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend, BarChart, Bar, CartesianGrid } from "recharts";
import { CASE_DATA, FLAGGED_CASES, SCATTER_DATA } from "../data";
import { Card, CardTitle, Metric, Pill, Insight, Grid } from "./ui";

const COLORS = { A: "#58a6ff", B: "#d29922", C: "#3fb950" };

function FlaggedTable() {
  return (
    <table style={{ width:"100%", borderCollapse:"collapse", fontSize:12 }}>
      <thead>
        <tr>
          {["Case","Physician","Flag","Case time","TSP"].map(h => (
            <th key={h} style={{ textAlign:"left", padding:"6px 10px", color:"var(--text3)", fontWeight:400, borderBottom:"1px solid var(--border)" }}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {FLAGGED_CASES.map(r => (
          <tr key={r.case} style={{ cursor:"default" }}>
            <td style={{ padding:"8px 10px", borderBottom:"1px solid var(--border)", color:"var(--text)", fontFamily:"'DM Mono',monospace", fontSize:11 }}>#{r.case}</td>
            <td style={{ padding:"8px 10px", borderBottom:"1px solid var(--border)", color:"var(--text2)" }}>Dr. {r.physician}</td>
            <td style={{ padding:"8px 10px", borderBottom:"1px solid var(--border)" }}><Pill level={r.severity === "red" ? "High" : "mod"}>{r.flag}</Pill></td>
            <td style={{ padding:"8px 10px", borderBottom:"1px solid var(--border)", color:"var(--text2)", fontFamily:"'DM Mono',monospace" }}>{r.caseTime} min</td>
            <td style={{ padding:"8px 10px", borderBottom:"1px solid var(--border)", color: r.tsp > 15 ? "var(--red)" : "var(--text2)", fontFamily:"'DM Mono',monospace" }}>{r.tsp} min</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function StepBreakdown() {
  const steps = ["prep","access","tsp","premap","ablation"];
  const stepLabels = { prep:"PT prep", access:"Access", tsp:"TSP", premap:"Pre-map", ablation:"Ablation" };
  const avgs = { A:{}, B:{}, C:{} };
  ["A","B","C"].forEach(doc => {
    const cases = CASE_DATA.filter(c => c.physician === doc);
    steps.forEach(s => {
      const vals = cases.map(c => c[s]).filter(v => v && v < 30);
      avgs[doc][s] = vals.length ? Math.round(vals.reduce((a,b) => a+b,0) / vals.length * 10) / 10 : 0;
    });
  });
  const data = steps.map(s => ({ step: stepLabels[s], A: avgs.A[s], B: avgs.B[s], C: avgs.C[s] }));
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top:5, right:5, left:-10, bottom:5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
        <XAxis dataKey="step" tick={{ fill:"var(--text3)", fontSize:11 }} axisLine={false} tickLine={false} />
        <YAxis tick={{ fill:"var(--text3)", fontSize:10 }} axisLine={false} tickLine={false} />
        <Tooltip contentStyle={{ background:"var(--bg2)", border:"1px solid var(--border2)", borderRadius:8, fontSize:12 }} labelStyle={{ color:"var(--text)" }} itemStyle={{ color:"var(--text2)" }} />
        <Legend wrapperStyle={{ fontSize:11, color:"var(--text2)" }} />
        <Bar dataKey="A" name="Dr. A" fill={COLORS.A} radius={[3,3,0,0]} />
        <Bar dataKey="B" name="Dr. B" fill={COLORS.B} radius={[3,3,0,0]} />
        <Bar dataKey="C" name="Dr. C" fill={COLORS.C} radius={[3,3,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export default function HistoryPanel() {
  const [filter, setFilter] = useState("All");
  const scatterSeries = Object.entries(SCATTER_DATA)
    .filter(([doc]) => filter === "All" || filter === doc)
    .map(([doc, pts]) => ({ doc, pts }));

  const allCases = CASE_DATA.filter(c => c.caseTime);
  const avgCaseTime = Math.round(allCases.reduce((a,b) => a + b.caseTime, 0) / allCases.length);
  const tspOutliers = CASE_DATA.filter(c => c.tsp > 15).length;

  return (
    <div>
      <Grid cols={4} gap={12}>
        <Metric label="Avg case time (90 days)" value={`${avgCaseTime} min`} sub="Down from 44 min in Jan" />
        <Metric label="TSP outliers (>15 min)" value={tspOutliers} sub="All Dr. B · complex anatomy" color="var(--red)" />
        <Metric label="Complex case rate" value="15%" sub="CTI / SVC / PST BOX" />
        <Metric label="Cases analysed" value={allCases.length} sub="Jan–Oct 2025" />
      </Grid>

      <Grid cols={2}>
        <Card>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:14 }}>
            <CardTitle>Risk score vs actual case time</CardTitle>
            <div style={{ display:"flex", gap:6 }}>
              {["All","A","B","C"].map(f => (
                <button key={f} onClick={() => setFilter(f)} style={{
                  padding:"3px 10px", fontSize:11, borderRadius:20,
                  border: `1px solid ${filter===f ? "var(--blue)" : "var(--border2)"}`,
                  background: filter===f ? "var(--blue-bg)" : "transparent",
                  color: filter===f ? "var(--blue)" : "var(--text2)", cursor:"pointer"
                }}>Dr. {f === "All" ? "All" : f}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <ScatterChart margin={{ top:5, right:10, left:-10, bottom:5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="x" name="Risk score" type="number" domain={[15,95]} tick={{ fill:"var(--text3)", fontSize:10 }} label={{ value:"Predicted risk score", position:"insideBottom", offset:-2, fill:"var(--text3)", fontSize:11 }} />
              <YAxis dataKey="y" name="Case time" type="number" domain={[20,125]} tick={{ fill:"var(--text3)", fontSize:10 }} label={{ value:"Case time (min)", angle:-90, position:"insideLeft", fill:"var(--text3)", fontSize:11 }} />
              <Tooltip cursor={{ strokeDasharray:"3 3" }} contentStyle={{ background:"var(--bg2)", border:"1px solid var(--border2)", borderRadius:8, fontSize:12 }} />
              <Legend wrapperStyle={{ fontSize:11, color:"var(--text2)" }} />
              {scatterSeries.map(({ doc, pts }) => (
                <Scatter key={doc} name={`Dr. ${doc}`} data={pts} fill={COLORS[doc]} opacity={0.85} />
              ))}
            </ScatterChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <CardTitle>Avg step duration by physician (min)</CardTitle>
          <StepBreakdown />
          <div style={{ marginTop:14 }}>
            <Insight level="High" title="Dr. B: TSP is the differentiating bottleneck" body="Dr. B avg TSP: 7.2 min vs Dr. A: 4.2 min. Four outlier cases pushed TSP to 22–37 min, all on Dr. B." style={{ marginBottom:8 }} />
            <Insight level="mod" title="Ablation duration drives 76% of case time variance" body="r = 0.76 between ablation duration and case time. Controlling case complexity is the single biggest lever." style={{ marginBottom:0 }} />
          </div>
        </Card>
      </Grid>

      <Card>
        <CardTitle>Flagged cases</CardTitle>
        <FlaggedTable />
      </Card>
    </div>
  );
}
