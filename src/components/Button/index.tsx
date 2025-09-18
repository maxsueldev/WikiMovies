import { useContext } from "react";
import styles from "./Button.module.css";
import ThemeContext from "../../context/Theme/ThemeContext";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
}

const Button = ({ children, ...rest }: ButtonProps) => {
  const { theme } = useContext(ThemeContext);
  return (
    <button className={`${styles.button} ${styles[theme]}`} {...rest}>
      {children}
    </button>
  );
};

export default Button;
