// src/redux/slices/lyricsSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTrackLyrics } from '../../services/musicService';

export const getLyrics = createAsyncThunk(
  'lyrics/getLyrics',
  async (trackId, { rejectWithValue }) => {
    try {
      return await fetchTrackLyrics(trackId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const lyricsSlice = createSlice({
  name: 'lyrics',
  initialState: {
    currentLyrics: [], // Array of { timeMs: number, text: string }
    activeLineIndex: 0,
    loading: false,
    error: null,
  },
  reducers: {
    setActiveLineIndex: (state, action) => {
      state.activeLineIndex = action.payload;
    },
    clearLyrics: (state) => {
      state.currentLyrics = [];
      state.activeLineIndex = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getLyrics.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getLyrics.fulfilled, (state, action) => {
        state.loading = false;
        state.currentLyrics = action.payload;
        state.activeLineIndex = 0;
      })
      .addCase(getLyrics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setActiveLineIndex, clearLyrics } = lyricsSlice.actions;
export default lyricsSlice.reducer;
