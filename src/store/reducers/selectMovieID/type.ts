export const SELECT_MOVIE = 'SET_SELECT_MOVIE';
export const UN_SELECT_MOVIE = 'SET_UN_SELECT_MOVIE';

export type MovieId = number | string | null;

export type selectState = {
  selectedMovieId: MovieId | null;
};

export type selectAction =
  | { type: typeof SELECT_MOVIE; payload: MovieId }
  | { type: typeof UN_SELECT_MOVIE };

