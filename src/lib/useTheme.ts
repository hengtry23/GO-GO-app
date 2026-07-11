"use client";

import { useCallback, useEffect, useState } from "react";
import {
  applyTheme,
  resolveInitialTheme,
  setStoredTheme,
  type Theme,
} from "./theme";

export function useTheme() {
  // Start undefined so the client's first render doesn't assume a value
  // before we've read localStorage/matchMedia, avoiding a hydration
  // mismatch. The blocking init script in the root layout already set
  // the correct `.dark` class on <html> before paint.
  const [theme, setTheme] = useState<Theme | undefined>(undefined);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(resolveInitialTheme());
  }, []);

  const setThemeAndPersist = useCallback((next: Theme) => {
    setTheme(next);
    applyTheme(next);
    setStoredTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeAndPersist(theme === "dark" ? "light" : "dark");
  }, [theme, setThemeAndPersist]);

  return { theme, setTheme: setThemeAndPersist, toggleTheme };
}
