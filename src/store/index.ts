import { configureStore } from '@reduxjs/toolkit'
import rootReducer from './rootReducer';

export const store = configureStore({ reducer: rootReducer });    // config มาจากทุกตัวที่รวมอยู่ใน rootReducer
export type AppDispatch = typeof store.dispatch;