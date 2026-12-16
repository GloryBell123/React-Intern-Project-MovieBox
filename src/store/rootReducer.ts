import { combineReducers } from 'redux';
import uiReducer from './reducers/ui/reducer.ts';
import modalReducer from './reducers/openModal/reduce.ts';

// รวมทุก Reducers ไว้ในตัวแปร rootReducer
const rootReducer = combineReducers({
  ui: uiReducer,
  modalReducer: modalReducer,

});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;