import { useContext } from "react";
import Button from "../Button";
import InputSearch from "../InputSearch";
import styles from "./Header.module.css";
import { MdSunny } from "react-icons/md";
import { FaMoon } from "react-icons/fa";
import ThemeContext from "../../context/Theme/ThemeContext";

const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className={`${styles.header} ${styles[theme]}`}>
      <a href="/">WikiMovies</a>
      <div className={styles.actions}>
        <InputSearch />
        <Button onClick={toggleTheme}>
          {theme === "light" ? <MdSunny /> : <FaMoon />}
        </Button>
      </div>
    </header>
  );
};

export default Header;
