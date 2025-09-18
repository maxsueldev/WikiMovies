import { createContext } from "react";
import type { Movie } from "../../interfaces/Movie";

interface MoviesContextType {
  movies: Movie[];
  prevPage: () => void;
  nextPage: () => void;
  page: number;
  totalPages: number;
  searchMovies: (query: string) => void;
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}

const MoviesContext = createContext<MoviesContextType>({
  movies: [],
  prevPage: () => {},
  nextPage: () => {},
  page: 1,
  totalPages: 1,
  searchMovies: () => {},
  searchTerm: "",
  setSearchTerm: () => {},
});

export default MoviesContext;
