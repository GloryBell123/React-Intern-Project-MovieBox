import {
  SELECT_MOVIE,
  UN_SELECT_MOVIE,
  type MovieId,
  type selectAction,
} from "./type";

export const selectMovie = (movieId: MovieId): selectAction => ({
  type: SELECT_MOVIE,
  payload: movieId,
});
export const unSelectMovie = (): selectAction => ({ type: UN_SELECT_MOVIE });
