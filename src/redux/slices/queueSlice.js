// src/redux/slices/queueSlice.js
import { createSlice } from '@reduxjs/toolkit';

const queueSlice = createSlice({
  name: 'queue',
  initialState: {
    currentTrack: null,
    queue: [],
    history: [],
    isShuffle: false,
    repeatMode: 'off', // 'off' | 'track' | 'queue'
  },
  reducers: {
    setCurrentTrack: (state, action) => {
      if (state.currentTrack) {
        state.history.push(state.currentTrack);
      }
      state.currentTrack = action.payload;
    },
    addToQueue: (state, action) => {
      const tracks = Array.isArray(action.payload) ? action.payload : [action.payload];
      state.queue.push(...tracks);
    },
    removeFromQueue: (state, action) => {
      const index = action.payload;
      if (index >= 0 && index < state.queue.length) {
        state.queue.splice(index, 1);
      }
    },
    playNext: (state) => {
      if (state.queue.length > 0) {
        if (state.currentTrack) {
          state.history.push(state.currentTrack);
        }
        state.currentTrack = state.queue.shift();
      }
    },
    playPrevious: (state) => {
      if (state.history.length > 0) {
        if (state.currentTrack) {
          state.queue.unshift(state.currentTrack);
        }
        state.currentTrack = state.history.pop();
      }
    },
    clearQueue: (state) => {
      state.queue = [];
    },
    toggleShuffle: (state) => {
      state.isShuffle = !state.isShuffle;
    },
    setRepeatMode: (state, action) => {
      state.repeatMode = action.payload;
    },
  },
});

export const {
  setCurrentTrack,
  addToQueue,
  removeFromQueue,
  playNext,
  playPrevious,
  clearQueue,
  toggleShuffle,
  setRepeatMode,
} = queueSlice.actions;

export default queueSlice.reducer;
