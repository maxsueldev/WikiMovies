import { useEffect, useState } from "react";
import MoviesContext from "./MoviesContext";
import type { Movie } from "../../interfaces/Movie";

interface MoviesProviderProps {
  children: React.ReactNode;
}

export function MoviesProvider({ children }: MoviesProviderProps) {
  const BASE_URL = import.meta.env.VITE_BASE_URL;
  const API_KEY = import.meta.env.VITE_API_KEY;

  const [movies, setMovies] = useState<Movie[]>([]);
  const [page, setPage] = useState<number>(1);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [searchTerm, setSearchTerm] = useState<string>("");

  const getTopRatedMovies = async (url: string) => {
    try {
      const response = await fetch(url);
      const data = await response.json();
      setMovies(data.results);
      setTotalPages((prev) => (prev === 1 ? data.total_pages : prev));
    } catch (error) {
      console.log("Erro ao buscar filmes:", error);
    }
  };

  const searchMovies = async (query: string) => {
    if (!query.trim()) return;

    const url = `${BASE_URL}/search/movie?api_key=${API_KEY}&language=pt-BR&query=${encodeURIComponent(
      query
    )}&page=1`;

    try {
      const response = await fetch(url);
      const data = await response.json();
      setMovies(data.results);
      setTotalPages(data.total_pages);
      setPage(1);
    } catch (err) {
      console.log("Erro na busca:", err);
    }
  };

  useEffect(() => {
    const topRatedUrl = `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=pt-BR&page=${page}`;
    getTopRatedMovies(topRatedUrl);
  }, [page]);

  const nextPage = () => {
    if (page < totalPages) setPage(page + 1);
  };

  const prevPage = () => {
    if (page > 1) setPage(page - 1);
  };

  return (
    <MoviesContext.Provider
      value={{
        movies,
        prevPage,
        nextPage,
        page,
        totalPages,
        searchMovies,
        searchTerm,
        setSearchTerm,
      }}
    >
      {children}
    </MoviesContext.Provider>
  );
}
