import {
  type CustomMovie,
  type CustomMoviesAction,
  ADD_CUSTOM_MOVIE,
  EDIT_CUSTOM_MOVIE,
  DELETE_CUSTOM_MOVIE,
} from "./type";

export const addCustomMovie = (item: CustomMovie): CustomMoviesAction => ({
  type: ADD_CUSTOM_MOVIE,
  payload: item,
});

export const editCustomMovie = (item: CustomMovie): CustomMoviesAction => ({
  type: EDIT_CUSTOM_MOVIE,
  payload: item,
});

export const deleteCustomMovie = (id: string): CustomMoviesAction => ({
  type: DELETE_CUSTOM_MOVIE,
  payload: id,
});
