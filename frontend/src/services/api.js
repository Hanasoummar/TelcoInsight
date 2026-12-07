import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "http://127.0.0.1:8000",
  timeout: 15000,
});

export const checkHealth = () => api.get("/health/").then((r) => r.data);

export const predictChurn = (payload) =>
  api.post("/predictions/predict", payload).then((r) => r.data);

export function describeError(err) {
  if (!err.response) return "Can't reach the prediction service. Check that the FastAPI server is running on port 8000.";
  const detail = err.response.data?.detail;
  if (err.response.status === 422 && Array.isArray(detail)) {
    return "The API rejected some values: " + detail.map((d) => `${d.loc?.slice(-1)[0]} (${d.msg})`).join(", ");
  }
  return typeof detail === "string" ? detail : `The service returned an error (${err.response.status}).`;
}
