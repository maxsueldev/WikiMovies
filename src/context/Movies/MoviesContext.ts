import { createContext } from "react";
import type { Movie } from "../../interfaces/Movie";

interface MoviesContextType {
  movies: Movie[];
  movieData: Movie | null;
  movieDetails: (id: string) => Promise<void>;
  setMovieData: (movie: Movie | null) => void;
  page: number;
  totalPages: number;
  prevPage: () => void;
  nextPage: () => void;
  searchMovies: (query: string, page?: number) => Promise<void>;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

const MoviesContext = createContext<MoviesContextType>({
  movies: [],
  movieDetails: async () => {},
  movieData: null,
  setMovieData: () => {},
  prevPage: () => {},
  nextPage: () => {},
  page: 1,
  totalPages: 1,
  searchMovies: async () => {},
  searchTerm: "",
  setSearchTerm: () => {},
});

export default MoviesContext;
