import { checkResponse } from "../utils/Utils.tsx";
import {
  type data,
  type genreList,
  type MovieFetch,
  type MovieDetail,
} from "../types/service.ts";
import { type MovieId } from "../store/reducers/selectMovieID/type.ts";

const token = import.meta.env.VITE_TMDB_TOKEN;

// Promise return generic type
async function request<data>(endpoint: string): Promise<data> {
  const response = await fetch(`https://api.themoviedb.org/3${endpoint}`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      accept: "application/json",
    },
  });

  checkResponse(response);
  return response.json();
}

export async function getMovies(movie: MovieFetch): Promise<data> {
  const page = movie.page ?? 1;

  switch (movie.category) {
    case "genre":
      return request<data>(
        `/discover/movie?with_genres=${movie.genreId}&page=${page}`,
      );
    case "trending":
      return request<data>(`/trending/movie/week?page=${page}`);
    case "popular":
      return request<data>(`/movie/popular?page=${page}`);
    case "top_rated":
      return request<data>(`/movie/top_rated?page=${page}`);
  }
}

export async function getGenreList(): Promise<genreList> {
  return request<genreList>("/genre/movie/list");
}

export async function getMovieDetail(movieId: MovieId): Promise<MovieDetail> {
  return request<MovieDetail>(`/movie/${movieId}?append_to_response=videos`);
}
