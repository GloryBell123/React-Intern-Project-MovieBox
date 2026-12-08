import { SET_VIEW_MODE, OPEN_MOVIE, CLOSE_MOVIE, type ViewMode, type MovieId,  type UiAction, } from './type';

/* 
กดอะไรให้ขึ้น UiAction => set ค่าเป็นอะไร
ใน UiAction จะ set ค่า {type: ประเภทที่ส่งมา;
                      payload: เปลี่ยนโหมด / เปิดหนังตาม id }
*/
export const setViewMode = (mode: ViewMode): UiAction => ({ type: SET_VIEW_MODE, payload: mode });
export const openMovie = (movieId: MovieId): UiAction => ({ type: OPEN_MOVIE, payload: movieId });
export const closeMovie = (): UiAction => ({ type: CLOSE_MOVIE });

// ไฟล์นี้เป็นฟังก์ชันที่สร้าง action ไว้ให้ dispatch
