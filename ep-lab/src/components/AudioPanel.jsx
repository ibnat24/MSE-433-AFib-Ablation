import { AUDIO_BAR_DATA } from "../data";
import { Card, CardTitle, ProgressRow, TlItem, Insight, SectionLabel, Grid } from "./ui";

const barColor = t => t === "a" ? "var(--red)" : t === "f" ? "var(--amber)" : "rgba(88,166,255,0.5)";

export default function AudioPanel() {
  return (
    <Grid cols={2}>
      <Card>
        <CardTitle>Speech density — current case (09:14–now)</CardTitle>
        <SectionLabel>Events per minute · colour = detected pattern</SectionLabel>

        <div style={{ display:"flex", alignItems:"flex-end", gap:3, height:60, margin:"10px 0" }}>
          {AUDIO_BAR_DATA.map((b, i) => (
            <div key={i} style={{
              flex: 1,
              borderRadius: "3px 3px 0 0",
              minHeight: 6,
              height: `${Math.round(b.h * 0.5 + 6)}px`,
              background: barColor(b.t),
              transition: "height 0.3s"
            }} />
          ))}
        </div>

        <div style={{ display:"flex", gap:16, fontSize:11, color:"var(--text2)", flexWrap:"wrap", marginBottom:20 }}>
          {[
            ["rgba(88,166,255,0.5)", "Normal"],
            ["var(--amber)",         "Communication spike"],
            ["var(--red)",           "Confirmation loop"]
          ].map(([c, l]) => (
            <span key={l} style={{ display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ width:10, height:10, background:c, borderRadius:2, flexShrink:0 }} />
              {l}
            </span>
          ))}
        </div>

        <CardTitle>Flagged events — this case</CardTitle>
        <div style={{ position:"relative", paddingLeft:22 }}>
          <div style={{ position:"absolute", left:7, top:4, bottom:4, width:1, background:"var(--border2)" }} />
          <TlItem
            time="09:21 · TSP phase"
            text="Communication spike — 4 speaker turns in 45s"
            sub="Likely: equipment positioning or catheter alignment discussion"
            severity="amber"
          />
          <TlItem
            time="09:45 · Ablation phase"
            text='Confirmation loop — "ready for energy" ×3'
            sub="Repeated in 2 min window. Flagged for post-case debrief."
            severity="red"
          />
          <TlItem
            time="09:33 · Post-TSP"
            text="Low speech density — smooth workflow"
            sub="Consistent with efficient pre-map phase"
            severity="green"
          />
        </div>
      </Card>

      <Card>
        <CardTitle>Aggregate audio insights — last 30 cases</CardTitle>
        <SectionLabel>Avg communication spikes per phase</SectionLabel>

        <div style={{ marginBottom: 20 }}>
          <ProgressRow label="PT prep"     pct={17} time="0.4 / case" color="rgba(88,166,255,0.4)" />
          <ProgressRow label="TSP"         pct={60} time="1.8 / case" color="var(--amber)" />
          <ProgressRow label="Ablation"    pct={85} time="2.4 / case" color="var(--red)" />
          <ProgressRow label="Verification"pct={38} time="1.0 / case" color="rgba(88,166,255,0.6)" />
          <ProgressRow label="Post-care"   pct={12} time="0.3 / case" color="rgba(88,166,255,0.35)" />
        </div>

        <Insight
          level="High"
          title="Confirmation loops → +8 min ablation time"
          body='Cases with 3+ repeated "ready for energy" exchanges averaged 29 min ablation vs 21 min baseline. A standardised verbal cue could reduce this friction.'
        />
        <Insight
          level="mod"
          title="TSP audio spikes predict difficult puncture"
          body="Communication spikes during TSP were 3.2× more likely in cases where TSP exceeded 10 min — detectable ~90s before the duration threshold is crossed."
        />
        <Insight
          level="Low"
          title="Low-speech cases are the fastest"
          body="Bottom quartile of speech events averaged 31 min case time vs 47 min for top quartile — reflecting implicit team coordination in experienced pairings."
          style={{ marginBottom: 0 }}
        />
      </Card>
    </Grid>
  );
}