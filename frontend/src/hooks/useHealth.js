import { useEffect, useState } from "react";
import { checkHealth } from "../services/api";

export default function useHealth() {
  const [status, setStatus] = useState("checking");
  useEffect(() => {
    let alive = true;
    const run = () =>
      checkHealth().then(() => alive && setStatus("available")).catch(() => alive && setStatus("unavailable"));
    run();
    const id = setInterval(run, 30000);
    return () => { alive = false; clearInterval(id); };
  }, []);
  return status;
}
