import { createContext } from "react";
import Theme from "../../interfaces/Theme";

interface ThemeContextTypes {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextTypes>({
  theme: "light",
  toggleTheme: () => {},
});

export default ThemeContext;
