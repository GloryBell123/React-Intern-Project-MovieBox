import { configureStore } from "@reduxjs/toolkit";
import rootReducer, { type RootState } from "./rootReducer";
import storage from "redux-persist/es/storage";
import {
  persistStore,
  persistReducer,
  type PersistConfig,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from "redux-persist";

const persistConfig: PersistConfig<RootState> = {
  key: "root",
  storage,
  whitelist: ["myListReducer", "customMoviesReducer"],
};

const persistedReducer = persistReducer<RootState>(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
    }),
});

export const persistor = persistStore(store);
export type AppDispatch = typeof store.dispatch;
