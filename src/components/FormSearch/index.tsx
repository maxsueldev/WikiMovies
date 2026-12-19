import { useContext, useState } from "react";
import styles from "./FormSearch.module.css";
import MoviesContext from "../../context/Movies/MoviesContext";
import Button from "../Button";
import ThemeContext from "../../context/Theme/ThemeContext";

const FormSearch = () => {
  const { theme } = useContext(ThemeContext);
  const { searchMovies } = useContext(MoviesContext);
  const [search, setSearch] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      searchMovies(search);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={`${styles[theme]} ${styles.form}`}>
      <input
        type="search"
        placeholder="Buscar filmes..."
        className={styles.input}
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      ></input>
      <Button type="submit">Buscar</Button>
    </form>
  );
};

export default FormSearch;
