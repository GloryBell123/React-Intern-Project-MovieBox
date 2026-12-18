import { SET_VIEW_MODE, type ViewMode, type UiAction, } from './type';

/* 
กดอะไรให้ขึ้น UiAction => set ค่าเป็นอะไร
ใน UiAction จะ set ค่า {type: ประเภทที่ส่งมา;
                      payload: เปลี่ยนโหมด / เปิดหนังตาม id }
*/
export const setViewMode = (mode: ViewMode): UiAction => ({ type: SET_VIEW_MODE, payload: mode });
// ไฟล์นี้เป็นฟังก์ชันที่สร้าง action ไว้ให้ dispatch
