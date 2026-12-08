import { combineReducers } from 'redux';
import uiReducer from './reducers/ui/reducer.ts';

// รวมทุก Reducers ไว้ในตัวแปร rootReducer
const rootReducer = combineReducers({
  ui: uiReducer,

});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;