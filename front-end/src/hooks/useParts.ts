import { useEffect, useState } from "react";
import type { Part } from "../types/part";

const API_URL = "http://localhost:5000";

export function useParts() {
  const [parts, setParts] = useState<Part[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`${API_URL}/parts`)
      .then((res) => {
        if (!res.ok)
          throw new Error(`Request failed with status ${res.status}`);
        return res.json() as Promise<Part[]>;
      })
      .then((data) => {
         setParts(data);
      })
      .catch((err: Error) => {
          setError(err instanceof Error ? err.message : "Failed to load parts");
      })
      .finally(() => {
       setLoading(false);
      });

    
  }, []);

  return { parts, loading, error };
}
