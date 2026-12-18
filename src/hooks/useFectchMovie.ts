import { useQuery } from "@tanstack/react-query";
import { type MovieFetch } from "../types/service.ts";
import { getMovies, getGenreList } from "../services/Services.tsx";

export function useFetchMovie(movie: MovieFetch, enabled = true) {
  return useQuery({
    queryKey: ["movies", movie],
    queryFn: () => getMovies(movie),
    enabled,
  });
}

export function useGenreListQuery() {
  return useQuery({
    queryKey: ["genresList"],
    queryFn: getGenreList,
  });
}

export function useFetchData(genreId?: number, page?: number) {
  const genreListQuery = useGenreListQuery();
  const topRated = useFetchMovie({ category: "top_rated", page });
  const popular = useFetchMovie({ category: "popular", page });
  const trending = useFetchMovie({ category: "trending", page });
  const genre = useFetchMovie(
    { category: "genre", genreId: genreId!, page },
    !!genreId,
  );

  return {
    topRated,
    popular,
    trending,
    genre,
    genreList: genreListQuery,
  };
}
