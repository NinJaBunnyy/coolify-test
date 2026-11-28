import { useEffect, useState } from "react";

export default function App() {
  const [count, setCount] = useState(null);
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/visits`)
      .then(r => r.json())
      .then(d => setCount(d.count));
  }, []);
  return <h1>Visits: {count ?? "loading..."}</h1>;
}