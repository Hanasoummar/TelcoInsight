const files = import.meta.glob("../data/evaluation.json", { eager: true, import: "default" });
const raw = Object.values(files)[0];

const isNum = (v) => typeof v === "number" && Number.isFinite(v);

function readConfusion(c) {
  if (!c) return null;
  const { tn, fp, fn, tp } = c;
  return [tn, fp, fn, tp].every((v) => isNum(v) && v >= 0) ? { tn, fp, fn, tp } : null;
}

function readRoc(r) {
  if (!r || !Array.isArray(r.fpr) || !Array.isArray(r.tpr)) return null;
  if (r.fpr.length !== r.tpr.length || r.fpr.length < 2) return null;
  const ok = r.fpr.every((v) => isNum(v) && v >= 0 && v <= 1) && r.tpr.every((v) => isNum(v) && v >= 0 && v <= 1);
  return ok ? { fpr: r.fpr, tpr: r.tpr } : null;
}

export const evaluation = {
  confusion: readConfusion(raw?.confusion_matrix),
  roc: readRoc(raw?.roc_curve),
};
