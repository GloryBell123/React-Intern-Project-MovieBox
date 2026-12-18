// ไฟล์นี้รับ action มาแล้วคืน state ใหม่
import { SET_VIEW_MODE, type UiAction, type UiState } from './type';

// ประกาศค่าเริ่มต้นของตัวแปร UiState
const initialState: UiState = {
  viewMode: 'card',
};

// function uiReducer(state, action) {switch("") {case"" : return {""}}}
export default function uiReducer(state: UiState = initialState, action: UiAction): UiState {
  switch (action.type) {  // UiAction มีค่า {type, payload}

    case SET_VIEW_MODE:   // ถ้า type = SET_VIEW_MODE ให้เปลี่ยน payload ใน return
      return { ...state, viewMode: action.payload };

    default:
      return state;
  }
}