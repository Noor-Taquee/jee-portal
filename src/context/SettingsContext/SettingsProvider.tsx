import { useState } from "react";
import { type AppTheme, SettingsContext } from ".";

const THEME_KEY = "theme";

interface SettingsProviderProps {
  children: React.ReactNode;
}

export default function SettingsProvider({ children }: SettingsProviderProps) {
  const [theme, setTheme] = useState<AppTheme>(() => {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved && ["system", "light", "dark"].includes(saved)) {
      return saved as AppTheme;
    }
    return "system";
  });
  function changeTheme(newTheme: AppTheme) {
    document.documentElement.dataset.theme = newTheme;
    localStorage.setItem(THEME_KEY, newTheme);
    setTheme(newTheme);
  }

  const [textSize, setTextSize] = useState<number>(18);
  function changeTextSize(val: number) {
    setTextSize((prev) => (prev += val));
  }

  const [simpleMode, setSimpleMode] = useState<boolean>(false);
  function toggleSimpleMode() {
    setSimpleMode((prev) => !prev);
  }

  const value = {
    theme,
    changeTheme,
    textSize,
    changeTextSize,
    simpleMode,
    toggleSimpleMode,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
}
