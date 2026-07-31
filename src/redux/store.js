import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer, FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER } from 'redux-persist';
import themeReducer from './themeSlice';
import projectReducer from './projectSlice';
import uiReducer from './uiSlice';
import blogReducer from './blogSlice';

// Custom storage wrapper for web browser compatibility in Vite ESM
const customStorage = {
  getItem: (key) => {
    try {
      const item = typeof window !== 'undefined' ? window.localStorage.getItem(key) : null;
      return Promise.resolve(item);
    } catch (e) {
      return Promise.resolve(null);
    }
  },
  setItem: (key, value) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.setItem(key, value);
      }
      return Promise.resolve(true);
    } catch (e) {
      return Promise.resolve(false);
    }
  },
  removeItem: (key) => {
    try {
      if (typeof window !== 'undefined') {
        window.localStorage.removeItem(key);
      }
      return Promise.resolve();
    } catch (e) {
      return Promise.resolve();
    }
  },
};

const rootReducer = combineReducers({
  theme: themeReducer,
  projects: projectReducer,
  ui: uiReducer,
  blog: blogReducer,
});

const persistConfig = {
  key: 'intrio-root',
  version: 1,
  storage: customStorage,
  whitelist: ['theme', 'projects'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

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
