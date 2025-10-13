import type { Movie } from "../../interfaces/Movie";
import { FaStar } from "react-icons/fa";
import formatDecimalNumber from "../../utils/formatDecimalNumber";
import styles from "./MovieCard.module.css";
import limitText from "../../utils/limitText";
import { useContext } from "react";
import ThemeContext from "../../context/Theme/ThemeContext";
import { Link } from "react-router-dom";

interface MovieCardProps {
  movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const IMG = import.meta.env.VITE_IMG;

  const image_poster_path = `${IMG}${movie.poster_path}`;
  const { theme } = useContext(ThemeContext);

  return (
    <div className={styles.container}>
      <Link to={`/movies/${movie.id}`} key={movie.id}>
        <img src={image_poster_path} alt="Imagem do filme" />
        <div className={styles[theme]}>
          <p className={styles.title}>{movie.title}</p>
          <p className={styles.overview}>{limitText(movie.overview, 60)}</p>
          <div className={styles.voteAverage}>
            <FaStar />
            <p>{formatDecimalNumber(movie.vote_average)}</p>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default MovieCard;
