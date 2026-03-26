export function computeRisk(fo, sa, la, prior, afib) {
  const foS = ((fo - 1) / 5) * 30;
  const saS = sa > 85 ? 22 : sa < 55 ? 12 : 5;
  const laS = la > 50 ? 20 : la > 42 ? 10 : 3;
  const priorS = prior ? 18 : 0;
  const afibS = afib === "Persistent" ? 10 : 0;
  return Math.min(100, Math.round(foS + saS + laS + priorS + afibS + 5));
}

export function computeTSP(fo, sa, prior) {
  if (fo > 3.5 || sa > 85 || prior) return "High";
  if (fo > 2.5 || sa > 75) return "Medium";
  return "Low";
}

export function tspPredText(level) {
  return level === "High" ? "12–25+ min" : level === "Medium" ? "6–12 min" : "2–6 min";
}

export function riskLevel(score) {
  return score >= 65 ? "High" : score >= 35 ? "Moderate" : "Low";
}

export function levelColor(level) {
  return level === "High" || level === "high" ? "var(--red)"
    : level === "Moderate" || level === "Medium" || level === "mod" ? "var(--amber)"
    : "var(--green)";
}

export function levelBg(level) {
  return level === "High" || level === "high" ? "var(--red-bg)"
    : level === "Moderate" || level === "Medium" || level === "mod" ? "var(--amber-bg)"
    : "var(--green-bg)";
}

export function avg(arr) {
  if (!arr.length) return 0;
  return arr.reduce((a, b) => a + b, 0) / arr.length;
}

export function schedSlot(score) {
  if (score > 65) return "Schedule as first case — high complexity requires peak team readiness.";
  if (score > 40) return "Schedule as case 2 of 3 — moderate complexity; team warmed up but not fatigued.";
  return "Flexible scheduling — low complexity. Can slot last if needed.";
}

export function schedTime(score) {
  const t = Math.round(32 + score * 0.32);
  return `Predicted ${t - 5}–${t + 5} min case time. Block ${t + 38} min total including post-care and turnover.`;
}
