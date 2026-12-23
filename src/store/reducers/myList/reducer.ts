import { TOGGLE_MY_LIST, type MyListAction, type MyListState } from "./type";
import { type Action } from "redux";

const initialState: MyListState = { items: [] };

export default function myListReducer(
  state: MyListState = initialState,
  action: MyListAction | Action,
): MyListState {
  switch (action.type) {
    case TOGGLE_MY_LIST: {
      const movie = (action as MyListAction).payload;
      if (!movie) return state;
      const exists = state.items.some((item) => item.id == movie.id);
      return {
        ...state,
        items: exists
          ? state.items.filter((item) => item.id !== movie.id)
          : [...state.items, movie],
      };
    }
    default:
      return state;
  }
}
