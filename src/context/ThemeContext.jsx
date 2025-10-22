import React, { createContext, useEffect, useState } from "react";
import "../themes/pink.css"; // varsayılan tema

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const getInitialTheme = () => {
    const saved = localStorage.getItem("appTheme");
    return saved === "dark" || saved === "light" ? saved : "light";
  };

  const getInitialPalette = () => {
    return localStorage.getItem("colorPalette") || "pink";
  };

  const [theme, setTheme] = useState(getInitialTheme);
  const [palette, setPalette] = useState(getInitialPalette);

  const toggleTheme = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  const changePalette = (newPalette) => {
    setPalette(newPalette);
    localStorage.setItem("colorPalette", newPalette);

    // dinamik olarak tema CSS dosyasını değiştir
    import(`../themes/${newPalette}.css`)
      .then(() => console.log(`Tema değiştirildi: ${newPalette}`))
      .catch(() => console.warn("Tema dosyası bulunamadı"));
  };

  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(theme);
    localStorage.setItem("appTheme", theme);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, palette, changePalette }}>
      {children}
    </ThemeContext.Provider>
  );
};
