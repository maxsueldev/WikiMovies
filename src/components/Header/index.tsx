import { useContext } from "react";
import Button from "../Button";
import FormSearch from "../FormSearch";
import styles from "./Header.module.css";
import { MdSunny } from "react-icons/md";
import { FaMoon } from "react-icons/fa";
import ThemeContext from "../../context/Theme/ThemeContext";

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={`${styles.header} ${styles[theme]}`}>
      <a className={styles.brand} href="/">
        WikiMovies
      </a>
      <div className={styles.themeButton}>
        <Button onClick={toggleTheme}>
          {theme === "light" ? <MdSunny /> : <FaMoon />}
        </Button>
      </div>
      <FormSearch />
    </header>
  );
};

export default Header;
