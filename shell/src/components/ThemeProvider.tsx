import React, { createContext, useContext, useMemo, useState } from "react";
import { eventBus } from "../eventBus/EventBus";

type Theme = "light" | "dark";
type ThemeCtx = { theme: Theme; toggle: () => void };
const ThemeContext = createContext<ThemeCtx>({
  theme: "light",
  toggle: () => {},
});

export const useTheme = () => useContext(ThemeContext);

const Styles: React.CSSProperties = {
  fontFamily: "system-ui, sans-serif",
  padding: 16,
};

const Provider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const value = useMemo(
    () => ({
      theme,
      toggle: () => {
        const next = theme === "light" ? "dark" : "light";
        setTheme(next);
        eventBus.publish("theme.changed", { theme: next });
      },
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      <div
        style={{
          ...Styles,
          background: theme === "light" ? "#fff" : "#111",
          color: theme === "light" ? "#111" : "#eee",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export default Provider;
