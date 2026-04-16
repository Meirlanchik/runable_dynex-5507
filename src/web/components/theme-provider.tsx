import { createContext, useContext, useEffect, useState } from "react";

type Theme = "dark" | "light";

const ThemeContext = createContext<{
  theme: Theme;
  toggleTheme: (x?: number, y?: number) => void;
}>({ theme: "dark", toggleTheme: () => {} });

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window !== "undefined") {
      return (localStorage.getItem("dynex-theme") as Theme) || "dark";
    }
    return "dark";
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
      root.classList.remove("light");
    } else {
      root.classList.remove("dark");
      root.classList.add("light");
    }
    localStorage.setItem("dynex-theme", theme);
  }, [theme]);

  const toggleTheme = (x?: number, y?: number) => {
    const next = theme === "dark" ? "light" : "dark";
    const cx = x ?? window.innerWidth / 2;
    const cy = y ?? window.innerHeight / 2;

    // Use View Transitions API if available
    if (!document.startViewTransition) {
      setTheme(next);
      return;
    }

    // Set clip-path origin on ::view-transition-new(root)
    const maxR = Math.ceil(
      Math.sqrt(
        Math.max(cx, window.innerWidth - cx) ** 2 +
        Math.max(cy, window.innerHeight - cy) ** 2
      )
    );

    document.documentElement.style.setProperty("--vt-x", `${cx}px`);
    document.documentElement.style.setProperty("--vt-y", `${cy}px`);
    document.documentElement.style.setProperty("--vt-r", `${maxR}px`);

    const transition = document.startViewTransition(() => {
      setTheme(next);
    });

    transition.ready.catch(() => {
      // fallback if transition not supported
    });
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
