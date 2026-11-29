import { createContext } from "react";

interface Theme {
  [key: string]: {
    background: string;
    foreground: string;
  }
};

const themes: Theme = {
  light: {
    background: "#fff",
    foreground: "#000",
  },
  dark: {
    background: "#000",
    foreground: "#fff",
  },
};

export const ThemeContext = createContext(themes);
