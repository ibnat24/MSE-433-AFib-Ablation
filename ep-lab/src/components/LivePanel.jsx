import { useState, useEffect } from "react";
import { Card, CardTitle, Metric, ProgressRow, TlItem, Grid, Insight } from "./ui";

const LIVE_STEPS = [
  { label: "PT prep / intubation", done: true,    elapsed: 18,  avg: 17.6, color: "var(--green)" },
  { label: "Access",               done: true,    elapsed: 4,   avg: 5.3,  color: "var(--green)" },
  { label: "TSP",                  done: true,    elapsed: 5,   avg: 4.2,  color: "var(--green)" },
  { label: "Pre-map",              done: true,    elapsed: 2,   avg: 1.3,  color: "var(--green)" },
  { label: "Ablation",             done: false,   elapsed: null, avg: 21.0, color: "var(--blue)"  },
  { label: "Verification",         done: false,   elapsed: null, avg: 5.0,  color: "var(--text3)" },
  { label: "Cath removal",         done: false,   elapsed: null, avg: 4.0,  color: "var(--text3)" },
  { label: "Post-care",            done: false,   elapsed: null, avg: 13.6, color: "var(--text3)" },
];

export default function LivePanel() {
  const [ablSec, setAblSec] = useState(14 * 60);
  const [totalSec, setTotalSec] = useState(24 * 60);
  const caseStartHour = 9, caseStartMin = 14;

  useEffect(() => {
    const id = setInterval(() => {
      setAblSec(s => s + 1);
      setTotalSec(s => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const ablMin = Math.floor(ablSec / 60);
  const ablSecs = ablSec % 60;
  const totalMin = Math.floor(totalSec / 60);
  const totalSecs = totalSec % 60;
  const ablPct = Math.min(95, Math.round((ablMin / 21) * 100));

  const now = new Date();
  const nowStr = `${String(now.getHours()).padStart(2,"0")}:${String(now.getMinutes()).padStart(2,"0")}`;

  const remainAvg = 5 + 4 + 13.6;
  const remaining = Math.max(0, Math.round(21 - ablMin + remainAvg));
  const finishMin = (caseStartMin + totalMin + remaining) % 60;
  const finishHour = caseStartHour + Math.floor((caseStartMin + totalMin + remaining) / 60);
  const finishStr = `${String(finishHour).padStart(2,"0")}:${String(finishMin).padStart(2,"0")}`;

  return (
    <div>
      <Grid cols={4} gap={12}>
        <Metric label="Current step" value="Ablation" sub="Step 5 of 8" />
        <Metric label="Elapsed time" value={`${totalMin}:${String(totalSecs).padStart(2,"0")}`} sub="min:sec · started 09:14" color="var(--blue)" />
        <Metric label="TSP duration" value="5 min" sub="Within normal range" color="var(--green)" />
        <Metric label="Projected finish" value={finishStr} sub={`~${remaining} min remaining`} />
      </Grid>

      <Grid cols={2}>
        <Card>
          <CardTitle>Step progress</CardTitle>
          {LIVE_STEPS.map((s, i) => {
            if (i < 4) return <ProgressRow key={s.label} label={s.label} pct={100} time={`${s.elapsed} min ✓`} color="var(--green)" />;
            if (i === 4) return <ProgressRow key={s.label} label={s.label} pct={ablPct} time={`${ablMin}:${String(ablSecs).padStart(2,"0")}…`} color="var(--blue)" />;
            return <ProgressRow key={s.label} label={s.label} pct={0} time="—" color="var(--text3)" />;
          })}
          <div style={{ marginTop:14, display:"flex", alignItems:"center", gap:8, fontSize:12,
            padding:"6px 12px", borderRadius:20, background:"var(--blue-bg)", color:"var(--blue)", width:"fit-content" }}>
            <span style={{ width:7, height:7, borderRadius:"50%", background:"var(--blue)", display:"inline-block",
              animation:"pulse 1.5s infinite" }} />
            Ablation in progress — LSPV targeted
          </div>
          <style>{`@keyframes pulse{0%,100%{opacity:1}50%{opacity:0.3}}`}</style>
        </Card>

        <Card>
          <CardTitle>Alert timeline</CardTitle>
          <div style={{ position:"relative", paddingLeft:22 }}>
            <div style={{ position:"absolute", left:7, top:4, bottom:4, width:1, background:"var(--border2)" }} />
            <TlItem time="09:14" text="Case started — full team assembled" severity="green" />
            <TlItem time="09:32 · TSP complete" text="TSP completed in 5 min" sub="Within predicted range (4–8 min) ✓" severity="green" />
            <TlItem time="09:38 · Ablation start" text="Ablation phase initiated" sub="LSPV targeted first" severity="green" />
            <TlItem time="09:45 · Audio flag" text="Repeated confirmation loop detected" sub='"Ready for energy?" exchange repeated 3× in 2 min — possible unclear readiness cue' severity="amber" />
            <TlItem time={`NOW · ${nowStr}`} text={`Ablation ongoing — ${ablMin}m ${ablSecs}s elapsed`} sub="Dr. A historical avg: 21 min total ablation" severity="now" />
          </div>

          <div style={{ marginTop:16 }}>
            <Insight level="mod" title="Ablation duration: watch"
              body={`${ablMin} min elapsed. Avg for Dr. A is 21 min. ${ablMin < 21 ? `~${21 - ablMin} min before threshold.` : "Approaching upper range — monitor."}`}
              style={{ marginBottom:0 }} />
          </div>
        </Card>
      </Grid>
    </div>
  );
}
