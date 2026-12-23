import {
  ADD_CUSTOM_MOVIE,
  EDIT_CUSTOM_MOVIE,
  DELETE_CUSTOM_MOVIE,
  type CustomMoviesAction,
  type CustomMoviesState,
} from "./type";

const initialState: CustomMoviesState = { items: [] };

export default function customMoviesReducer(
  state: CustomMoviesState = initialState,
  action: CustomMoviesAction,
): CustomMoviesState {
  switch (action.type) {
    case ADD_CUSTOM_MOVIE:
      return { ...state, items: [...state.items, action.payload] };
    case EDIT_CUSTOM_MOVIE:
      return {
        ...state,
        items: state.items.map((movie) =>
          movie.id === action.payload.id ? action.payload : movie,
        ),
      };
    case DELETE_CUSTOM_MOVIE:
      return {
        ...state,
        items: state.items.filter((movie) => movie.id !== action.payload),
      };
    default:
      return state;
  }
}
