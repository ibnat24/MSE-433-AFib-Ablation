import { levelColor, levelBg } from "../utils";

export function Card({ children, style }) {
  return (
    <div style={{ background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 12, padding: 18, ...style }}>
      {children}
    </div>
  );
}

export function CardTitle({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 500, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.07em", marginBottom: 14 }}>
      {children}
    </div>
  );
}

export function Metric({ label, value, sub, color }) {
  return (
    <div style={{ background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 8, padding: "14px 16px" }}>
      <div style={{ fontSize: 11, color: "var(--text2)", marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 24, fontWeight: 300, fontFamily: "'DM Mono', monospace", color: color || "var(--text)" }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: "var(--text3)", marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export function Pill({ children, level }) {
  return (
    <span style={{
      fontSize: 11, fontWeight: 500, padding: "3px 10px", borderRadius: 20,
      background: levelBg(level), color: levelColor(level)
    }}>
      {children}
    </span>
  );
}

export function Insight({ level, title, body, style }) {
  return (
    <div style={{
      borderRadius: 8, padding: "12px 14px",
      borderLeft: `3px solid ${levelColor(level)}`,
      background: levelBg(level),
      marginBottom: 10, ...style
    }}>
      <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text)", marginBottom: 3 }}>{title}</div>
      <div style={{ fontSize: 12, color: "var(--text2)", lineHeight: 1.5 }}>{body}</div>
    </div>
  );
}

export function RiskBar({ pct, level, style }) {
  return (
    <div style={{ height: 6, background: "var(--bg3)", borderRadius: 3, overflow: "hidden", ...style }}>
      <div style={{ height: "100%", width: `${pct}%`, background: levelColor(level), borderRadius: 3, transition: "width 0.4s, background 0.4s" }} />
    </div>
  );
}

export function ProgressRow({ label, pct, time, color }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
      <span style={{ fontSize: 12, color: "var(--text2)", minWidth: 140 }}>{label}</span>
      <div style={{ flex: 1, height: 5, background: "var(--bg3)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", width: `${pct}%`, background: color || "var(--blue)", borderRadius: 3, transition: "width 0.6s" }} />
      </div>
      <span style={{ fontSize: 11, fontFamily: "'DM Mono', monospace", color: "var(--text3)", minWidth: 52, textAlign: "right" }}>{time}</span>
    </div>
  );
}

export function TlItem({ time, text, sub, severity }) {
  const dotColor = severity === "red" ? "var(--red)" : severity === "amber" ? "var(--amber)" : severity === "now" ? "var(--blue)" : "var(--green)";
  const dotBg = severity === "now" ? "var(--blue)" : dotColor.replace(")", ", 0.2)").replace("var(", "rgba(").replace("--red", "248,81,73").replace("--amber", "210,153,34").replace("--green", "63,185,80");
  return (
    <div style={{ position: "relative", marginBottom: 16 }}>
      <div style={{ position: "absolute", left: -18, top: 4, width: 8, height: 8, borderRadius: "50%", border: `1.5px solid ${dotColor}`, background: severity === "now" ? "var(--blue)" : "transparent", boxShadow: severity === "now" ? `0 0 0 3px rgba(88,166,255,0.2)` : "none" }} />
      <div style={{ fontSize: 10, fontFamily: "'DM Mono', monospace", color: "var(--text3)" }}>{time}</div>
      <div style={{ fontSize: 13, color: "var(--text)", marginTop: 1 }}>{text}</div>
      {sub && <div style={{ fontSize: 11, color: "var(--text2)", marginTop: 2, lineHeight: 1.4 }}>{sub}</div>}
    </div>
  );
}

export function SectionLabel({ children }) {
  return (
    <div style={{ fontSize: 10, fontWeight: 500, color: "var(--text3)", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: 10 }}>
      {children}
    </div>
  );
}

export function Grid({ cols, children, gap }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, minmax(0,1fr))`, gap: gap || 14, marginBottom: 14 }}>
      {children}
    </div>
  );
}
