import { useEffect, useState } from "react";
import { useAppStore } from "@/store/useAppStore";

export function useReducedMotion(): boolean {
  const userPref = useAppStore((state) => state.reducedMotion);
  const [systemPref, setSystemPref] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemPref(query.matches);

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemPref(event.matches);
    };

    query.addEventListener("change", handleChange);
    return () => query.removeEventListener("change", handleChange);
  }, []);

  return userPref || systemPref;
}
