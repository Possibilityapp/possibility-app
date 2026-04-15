
import { useEffect, useState } from "react";

export default function Home() {
  const [metrics, setMetrics] = useState({});
  useEffect(() => {
    fetch(process.env.NEXT_PUBLIC_API + "/metrics", {
      headers: { Authorization: localStorage.getItem("token") }
    })
      .then(res => res.json())
      .then(setMetrics);
  }, []);
  return (
    <div style={{ padding: 40 }}>
      <h1>Dashboard</h1>
      <p>Events: {metrics.totalEvents || 0}</p>
    </div>
  );
}
