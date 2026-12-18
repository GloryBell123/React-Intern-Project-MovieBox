import { combineReducers } from 'redux';
import uiReducer from './reducers/ui/reducer';
import modalReducer from './reducers/openModal/reduce';
import selectReducer from './reducers/selectMovieID/reducer';
import myListReducer from './reducers/myList/reducer';

const rootReducer = combineReducers({
  ui: uiReducer,
  modalReducer: modalReducer,
  selectReducer: selectReducer,
  myListReducer: myListReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;