import { combineReducers } from "redux";
import uiReducer from "./reducers/ui/reducer";
import modalReducer from "./reducers/openModal/reduce";
import selectReducer from "./reducers/selectMovieID/reducer";
import myListReducer from "./reducers/myList/reducer";
import customMoviesReducer from "./reducers/customMovie/reducer";

const rootReducer = combineReducers({
  ui: uiReducer,
  modalReducer: modalReducer,
  selectReducer: selectReducer,
  myListReducer: myListReducer,
  customMoviesReducer: customMoviesReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
