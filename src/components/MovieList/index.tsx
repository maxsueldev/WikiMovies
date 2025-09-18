import { useContext } from "react";
import MoviesContext from "../../context/Movies/MoviesContext";
import MovieCard from "../MovieCard";
import Button from "../Button";
import styles from "./MovieList.module.css";

const MovieList = () => {
  const { movies, prevPage, nextPage, page, totalPages } =
    useContext(MoviesContext);

  return (
    <div>
      <div className={styles.paginate}>
        <Button onClick={prevPage} disabled={page === 1}>
          Anterior
        </Button>
        <span className={styles.spanPage}>
          {page} / {totalPages}
        </span>
        <Button onClick={nextPage} disabled={page === totalPages}>
          Próxima
        </Button>
      </div>
      <div className={styles.moviesList}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
