export const SET_VIEW_MODE = 'ui/SET_VIEW_MODE';
export const OPEN_MOVIE = 'ui/OPEN_MOVIE';
export const CLOSE_MOVIE = 'ui/CLOSE_MOVIE';

export type ViewMode = 'card' | 'table';
export type MovieId = number | string | null; // string สำหรับหนังที่เพิ่มเอง เช่น "custom-1733300000000"

export type UiState = {
  viewMode: ViewMode;
  selectedMovieId: MovieId | null;
};

export type UiAction =
  | { type: typeof SET_VIEW_MODE; payload: ViewMode }
  | { type: typeof OPEN_MOVIE; payload: MovieId }
  | { type: typeof CLOSE_MOVIE };


// ไฟล์นี้สำหรับประกาศ type ของตัวแปร
// export ไปให้ reducer.ts / action.ts ใช้งาน