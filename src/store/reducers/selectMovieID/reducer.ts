import {
  SELECT_MOVIE,
  UN_SELECT_MOVIE,
  type selectAction,
  type selectState,
} from "./type";

const initialState: selectState = {
  selectedMovieId: null,
};

export default function selectReducer(
  state: selectState = initialState,
  action: selectAction,
): selectState {
  switch (action.type) {
    case SELECT_MOVIE:
      return { ...state, selectedMovieId: action.payload };

    case UN_SELECT_MOVIE:
      return { ...state, selectedMovieId: null };

    default:
      return state;
  }
}
