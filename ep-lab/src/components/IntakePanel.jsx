import { useState } from "react";
import { computeRisk, computeTSP, tspPredText, riskLevel, levelColor, schedSlot, schedTime } from "../utils";
import { Card, CardTitle, Insight, RiskBar, Pill, SectionLabel, Grid } from "./ui";

const EMPTY = {
  id: "", firstName: "", lastName: "", age: "", dob: "",
  mrn: "", physician: "A", scheduledTime: "",
  fo: 2.5, sa: 70, la: 40,
  prior: "0", afib: "Paroxysmal", bmi: "",
  notes: ""
};

function Field({ label, required, children, hint }) {
  return (
    <div style={{ marginBottom: 16 }}>
      <label style={{ display:"block", fontSize:12, fontWeight:500, color:"var(--text2)", marginBottom:6 }}>
        {label}{required && <span style={{ color:"var(--red)", marginLeft:3 }}>*</span>}
      </label>
      {children}
      {hint && <div style={{ fontSize:11, color:"var(--text3)", marginTop:4 }}>{hint}</div>}
    </div>
  );
}

function Input({ value, onChange, type="text", placeholder, min, max, step }) {
  return (
    <input
      type={type} value={value} onChange={onChange}
      placeholder={placeholder} min={min} max={max} step={step}
      style={{
        width:"100%", padding:"8px 12px", fontSize:13,
        background:"var(--bg3)", border:"1px solid var(--border2)",
        borderRadius:8, color:"var(--text)", fontFamily:"'DM Sans',sans-serif",
        outline:"none"
      }}
      onFocus={e => e.target.style.borderColor = "var(--blue)"}
      onBlur={e => e.target.style.borderColor = "var(--border2)"}
    />
  );
}

function Select({ value, onChange, children }) {
  return (
    <select value={value} onChange={onChange} style={{
      width:"100%", padding:"8px 12px", fontSize:13,
      background:"var(--bg3)", border:"1px solid var(--border2)",
      borderRadius:8, color:"var(--text)", fontFamily:"'DM Sans',sans-serif",
      outline:"none", cursor:"pointer"
    }}>
      {children}
    </select>
  );
}

function SliderField({ label, min, max, step, value, onChange, display, hint }) {
  return (
    <Field label={label} hint={hint}>
      <div style={{ display:"flex", alignItems:"center", gap:12 }}>
        <input type="range" min={min} max={max} step={step} value={value} onChange={onChange}
          style={{ flex:1, accentColor:"var(--blue)", height:4 }} />
        <span style={{ fontSize:13, fontFamily:"'DM Mono',monospace", color:"var(--text)", minWidth:60, textAlign:"right",
          background:"var(--bg3)", padding:"4px 10px", borderRadius:6, border:"1px solid var(--border)" }}>
          {display}
        </span>
      </div>
    </Field>
  );
}

function RiskSummary({ form }) {
  const fo = parseFloat(form.fo) || 2.5;
  const sa = parseFloat(form.sa) || 70;
  const la = parseFloat(form.la) || 40;
  const prior = form.prior === "1";
  const afib = form.afib;

  const score = computeRisk(fo, sa, la, prior, afib);
  const rLevel = riskLevel(score);
  const tspLevel = computeTSP(fo, sa, prior);

  const tspInsight = {
    High:   { title:"Difficult TSP anticipated",         body:"Have RF needle + ICE echo ready. Assign most experienced physician. Schedule as first case." },
    Medium: { title:"Moderate TSP difficulty expected",  body:"ICE guidance on standby. Recommend scheduling as 2nd case of day." },
    Low:    { title:"Standard TSP expected",             body:"Normal septal anatomy. Routine approach. No special preparation needed." },
  }[tspLevel];

  return (
    <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
      <Card>
        <CardTitle>Composite risk score</CardTitle>
        <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:6 }}>
          <span style={{ fontSize:52, fontWeight:300, fontFamily:"'DM Mono',monospace", color:levelColor(rLevel), lineHeight:1 }}>{score}</span>
          <Pill level={rLevel}>{rLevel}</Pill>
        </div>
        <RiskBar pct={score} level={rLevel} style={{ margin:"8px 0 6px" }} />
        <div style={{ fontSize:11, color:"var(--text3)" }}>Score out of 100</div>
      </Card>

      <Card>
        <CardTitle>TSP difficulty</CardTitle>
        <div style={{ display:"flex", alignItems:"baseline", gap:10, marginBottom:6 }}>
          <span style={{ fontSize:28, fontWeight:300, fontFamily:"'DM Mono',monospace", color:levelColor(tspLevel) }}>{tspLevel}</span>
          <span style={{ fontSize:12, color:"var(--text2)" }}>{tspPredText(tspLevel)}</span>
        </div>
        <RiskBar pct={tspLevel==="High"?85:tspLevel==="Medium"?52:20} level={tspLevel} style={{ marginBottom:10 }} />
        <Insight level={tspLevel} title={tspInsight.title} body={tspInsight.body} style={{ marginBottom:0 }} />
      </Card>

      <Card>
        <CardTitle>Scheduling recommendation</CardTitle>
        <Insight level="Low"  title="Case slot"       body={schedSlot(score)} style={{ marginBottom:8 }} />
        <Insight level="mod"  title="Time estimate"   body={schedTime(score)} style={{ marginBottom:0 }} />
      </Card>
    </div>
  );
}

export default function IntakePanel({ onSubmit }) {
  const [form, setForm] = useState(EMPTY);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }));

  function validate() {
    const e = {};
    if (!form.firstName.trim()) e.firstName = "Required";
    if (!form.lastName.trim())  e.lastName  = "Required";
    if (!form.age || isNaN(form.age)) e.age = "Required";
    if (!form.mrn.trim())       e.mrn       = "Required";
    if (!form.scheduledTime)    e.scheduledTime = "Required";
    return e;
  }

  function handleSubmit() {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setSubmitted(true);
    onSubmit && onSubmit({
      ...form,
      name: `${form.firstName[0]}. ${form.lastName}`,
      fo: parseFloat(form.fo),
      sa: parseFloat(form.sa),
      la: parseFloat(form.la),
      prior: form.prior === "1",
      age: parseInt(form.age),
    });
  }

  function handleReset() {
    setForm(EMPTY); setSubmitted(false); setErrors({});
  }

  if (submitted) {
    return (
      <div style={{ maxWidth:500, margin:"60px auto", textAlign:"center" }}>
        <div style={{ width:56, height:56, borderRadius:"50%", background:"var(--green-bg)", border:"2px solid var(--green)",
          display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px" }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--green)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <div style={{ fontSize:20, fontWeight:500, color:"var(--text)", marginBottom:8 }}>Patient registered</div>
        <div style={{ fontSize:13, color:"var(--text2)", marginBottom:6 }}>
          {form.firstName} {form.lastName} · MRN {form.mrn}
        </div>
        <div style={{ fontSize:13, color:"var(--text2)", marginBottom:28 }}>
          Scheduled {form.scheduledTime} · Dr. {form.physician}
        </div>
        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          <button onClick={handleReset} style={{
            padding:"8px 20px", fontSize:13, borderRadius:8, cursor:"pointer",
            background:"transparent", border:"1px solid var(--border2)", color:"var(--text2)"
          }}>Add another patient</button>
          <button onClick={() => setSubmitted(false)} style={{
            padding:"8px 20px", fontSize:13, borderRadius:8, cursor:"pointer",
            background:"var(--blue-bg)", border:"1px solid var(--blue)", color:"var(--blue)"
          }}>Edit this patient</button>
        </div>
      </div>
    );
  }

  const err = (f) => errors[f] ? (
    <div style={{ fontSize:11, color:"var(--red)", marginTop:4 }}>{errors[f]}</div>
  ) : null;

  return (
    <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:20, alignItems:"start" }}>
      {/* Left: form */}
      <div style={{ display:"flex", flexDirection:"column", gap:14 }}>

        {/* Patient demographics */}
        <Card>
          <CardTitle>Patient demographics</CardTitle>
          <Grid cols={2} gap={14}>
            <Field label="First name" required>
              <Input value={form.firstName} onChange={set("firstName")} placeholder="e.g. Maria" />
              {err("firstName")}
            </Field>
            <Field label="Last name" required>
              <Input value={form.lastName} onChange={set("lastName")} placeholder="e.g. Okonkwo" />
              {err("lastName")}
            </Field>
          </Grid>
          <Grid cols={3} gap={14}>
            <Field label="Age" required>
              <Input type="number" value={form.age} onChange={set("age")} placeholder="68" min={18} max={99} />
              {err("age")}
            </Field>
            <Field label="Date of birth">
              <Input type="date" value={form.dob} onChange={set("dob")} />
            </Field>
            <Field label="MRN" required>
              <Input value={form.mrn} onChange={set("mrn")} placeholder="e.g. 2026-0412" />
              {err("mrn")}
            </Field>
          </Grid>
        </Card>

        {/* Scheduling */}
        <Card>
          <CardTitle>Scheduling</CardTitle>
          <Grid cols={2} gap={14}>
            <Field label="Scheduled time" required>
              <Input type="time" value={form.scheduledTime} onChange={set("scheduledTime")} />
              {err("scheduledTime")}
            </Field>
            <Field label="Assigned physician">
              <Select value={form.physician} onChange={set("physician")}>
                <option value="A">Dr. A</option>
                <option value="B">Dr. B</option>
                <option value="C">Dr. C</option>
              </Select>
            </Field>
          </Grid>
        </Card>

        {/* Clinical info */}
        <Card>
          <CardTitle>Clinical profile</CardTitle>
          <Grid cols={2} gap={14}>
            <Field label="AFib type">
              <Select value={form.afib} onChange={set("afib")}>
                <option value="Paroxysmal">Paroxysmal</option>
                <option value="Persistent">Persistent</option>
              </Select>
            </Field>
            <Field label="Prior ablation">
              <Select value={form.prior} onChange={set("prior")}>
                <option value="0">No (first time)</option>
                <option value="1">Yes (redo)</option>
              </Select>
            </Field>
          </Grid>
          <Field label="BMI" hint="Optional — used to flag access difficulty">
            <Input type="number" value={form.bmi} onChange={set("bmi")} placeholder="e.g. 28" min={15} max={60} />
          </Field>
        </Card>

        {/* TEE / Ultrasound */}
        <Card>
          <CardTitle>TEE ultrasound measurements</CardTitle>
          <SectionLabel>From pre-procedure imaging — used to predict TSP difficulty</SectionLabel>

          <SliderField
            label="Fossa ovalis thickness (mm)"
            min={1} max={6} step={0.1}
            value={form.fo}
            onChange={set("fo")}
            display={`${parseFloat(form.fo).toFixed(1)} mm`}
            hint="Normal: 1.0–2.5 mm · Elevated risk: >3.5 mm"
          />
          <SliderField
            label="Septal angle (°)"
            min={40} max={110} step={1}
            value={form.sa}
            onChange={set("sa")}
            display={`${form.sa}°`}
            hint="Normal: 55–80° · Difficult: >85°"
          />
          <SliderField
            label="Left atrial diameter (mm)"
            min={30} max={65} step={1}
            value={form.la}
            onChange={set("la")}
            display={`${form.la} mm`}
            hint="Normal: <40 mm · Enlarged: >50 mm"
          />
        </Card>

        {/* Notes */}
        <Card>
          <CardTitle>Clinical notes</CardTitle>
          <textarea
            value={form.notes}
            onChange={set("notes")}
            placeholder="Any additional context, complexity flags, or relevant history..."
            rows={4}
            style={{
              width:"100%", padding:"10px 12px", fontSize:13, resize:"vertical",
              background:"var(--bg3)", border:"1px solid var(--border2)",
              borderRadius:8, color:"var(--text)", fontFamily:"'DM Sans',sans-serif",
              outline:"none", lineHeight:1.6
            }}
            onFocus={e => e.target.style.borderColor = "var(--blue)"}
            onBlur={e => e.target.style.borderColor = "var(--border2)"}
          />
        </Card>

        {/* Submit */}
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end", paddingBottom:24 }}>
          <button onClick={handleReset} style={{
            padding:"9px 20px", fontSize:13, borderRadius:8, cursor:"pointer",
            background:"transparent", border:"1px solid var(--border2)", color:"var(--text2)"
          }}>Clear</button>
          <button onClick={handleSubmit} style={{
            padding:"9px 24px", fontSize:13, fontWeight:500, borderRadius:8, cursor:"pointer",
            background:"var(--blue)", border:"none", color:"#fff"
          }}>Register patient</button>
        </div>
      </div>

      {/* Right: live risk preview */}
      <div style={{ position:"sticky", top:0 }}>
        <div style={{ fontSize:11, fontWeight:500, color:"var(--text3)", textTransform:"uppercase",
          letterSpacing:"0.07em", marginBottom:10 }}>Live risk preview</div>
        <RiskSummary form={form} />
      </div>
    </div>
  );
}
