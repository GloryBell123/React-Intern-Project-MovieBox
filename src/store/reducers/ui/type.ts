export const SET_VIEW_MODE = 'ui/SET_VIEW_MODE';

export type ViewMode = 'card' | 'table';

export type UiState = {
  viewMode: ViewMode;
};

export type UiAction =
  | { type: typeof SET_VIEW_MODE; payload: ViewMode }


// ไฟล์นี้สำหรับประกาศ type ของตัวแปร
// export ไปให้ reducer.ts / action.ts ใช้งาน