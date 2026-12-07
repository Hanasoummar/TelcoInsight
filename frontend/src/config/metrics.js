
export const THRESHOLD = 0.6;

export const metrics = [
  { key: "accuracy", label: "Accuracy", value: 78.14 },
  { key: "precision", label: "Precision", value: 57.14 },
  { key: "recall", label: "Recall", value: 70.59 },
  { key: "f1", label: "F1-score", value: 63.16 },
  { key: "rocAuc", label: "ROC-AUC", value: 83.93 },
];

export const metric = (key) => metrics.find((m) => m.key === key);
export const pct = (v) => `${v.toFixed(2)}%`;

export const model = {
  algorithm: "XGBoost",
  family: "Gradient-boosted trees",
  evaluationData: "Held-out test set",
};
