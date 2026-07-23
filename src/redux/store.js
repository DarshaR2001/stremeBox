// src/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import tracksReducer from './slices/tracksSlice';
import favouritesReducer from './slices/favouritesSlice';
import themeReducer from './slices/themeSlice';
import offlineReducer from './slices/offlineSlice';
import queueReducer from './slices/queueSlice';
import lyricsReducer from './slices/lyricsSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    tracks: tracksReducer,
    favourites: favouritesReducer,
    theme: themeReducer,
    offline: offlineReducer,
    queue: queueReducer,
    lyrics: lyricsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export default store;