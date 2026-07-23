// src/redux/slices/tracksSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchTracks, searchTracks } from '../../services/musicService';

export const getTracks = createAsyncThunk(
  'tracks/getTracks',
  async (_, { rejectWithValue }) => {
    try {
      const tracks = await fetchTracks();
      return tracks;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const searchForTracks = createAsyncThunk(
  'tracks/searchForTracks',
  async (query, { rejectWithValue }) => {
    try {
      const tracks = await searchTracks(query);
      return tracks;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const tracksSlice = createSlice({
  name: 'tracks',
  initialState: {
    tracks: [],
    selectedTrack: null,
    loading: false,
    error: null,
  },
  reducers: {
    setSelectedTrack: (state, action) => {
      state.selectedTrack = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTracks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getTracks.fulfilled, (state, action) => {
        state.loading = false;
        state.tracks = action.payload;
      })
      .addCase(getTracks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(searchForTracks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchForTracks.fulfilled, (state, action) => {
        state.loading = false;
        state.tracks = action.payload;
      })
      .addCase(searchForTracks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSelectedTrack } = tracksSlice.actions;
export default tracksSlice.reducer;
