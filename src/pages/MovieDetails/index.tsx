import { useContext, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MoviesContext from "../../context/Movies/MoviesContext";
import styles from "./MovieDetails.module.css";
import formatDate from "../../utils/formatDate";
import formatRuntime from "../../utils/formatRuntime";

const MovieDetails = () => {
  const { id } = useParams();
  const { movieDetails, movieData, setMovieData } = useContext(MoviesContext);
  const navigate = useNavigate();
  const IMG = import.meta.env.VITE_IMG;

  useEffect(() => {
    if (id) {
      movieDetails(id);
    }
    return () => {
      setMovieData(null);
    };
  }, [id]);

  if (!movieData) {
    return <p className={styles.loading}>Carregando detalhes do filme...</p>;
  }

  const image_poster_path = `${IMG}${movieData.poster_path}`;
  const backgroundImageUrl = `${IMG}${movieData.backdrop_path}`;

  const release_date = formatDate(movieData.release_date);
  const fullYear = new Date(movieData.release_date).getFullYear();
  const genreNames = movieData.genres.map((genre) => genre.name).join(", ");
  const runtime = formatRuntime(movieData.runtime);

  console.log(movieData);

  return (
    <div
      className={styles.container}
      style={{
        backgroundImage: `url(${backgroundImageUrl})`,
      }}
    >
      <div className={styles.overlay}>
        <img
          className={styles.imagePost}
          src={image_poster_path}
          alt="poster_path"
        />
        <div className={styles.content}>
          <div className={styles.heading}>
            <h2>
              {movieData.title} ({fullYear})
            </h2>
            <p>
              {release_date} ({movieData.origin_country}) . {genreNames}.{" "}
              {runtime}
            </p>
          </div>
          <p className={styles.sinopseTitle}>Sinopse:</p>
          <p className={styles.overview}>{movieData.overview}</p>

          <button className={styles.btnToBack} onClick={() => navigate(-1)}>
            Voltar
          </button>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
