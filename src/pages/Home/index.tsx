import { useContext } from "react";
import Header from "../../components/Header";
import MovieList from "../../components/MovieList";
import styles from "./Home.module.css";
import ThemeContext from "../../context/Theme/ThemeContext";

const Home = () => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className={`${styles.container} ${styles[theme]}`}>
      <Header />
      <main className={styles.main}>
        <h1>Filmes populares</h1>
        <MovieList />
      </main>
    </div>
  );
};

export default Home;
