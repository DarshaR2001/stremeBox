// src/redux/slices/offlineSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import {
  downloadTrack as downloadTrackService,
  removeDownloadedTrack as removeTrackService,
  getOfflineTracks,
} from '../../services/offlineService';

export const loadOfflineTracks = createAsyncThunk(
  'offline/loadTracks',
  async (_, { rejectWithValue }) => {
    try {
      return await getOfflineTracks();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const downloadTrack = createAsyncThunk(
  'offline/downloadTrack',
  async (track, { dispatch, rejectWithValue }) => {
    try {
      const downloaded = await downloadTrackService(track, (progress) => {
        dispatch(setDownloadProgress({ trackId: track.idTrack, progress }));
      });
      return downloaded;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const removeTrack = createAsyncThunk(
  'offline/removeTrack',
  async (trackId, { rejectWithValue }) => {
    try {
      return await removeTrackService(trackId);
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const offlineSlice = createSlice({
  name: 'offline',
  initialState: {
    downloadedTracks: {}, // trackId -> track metadata with localAudioUri
    progress: {}, // trackId -> progress percentage (0-100)
    isOfflineMode: false,
    loading: false,
    error: null,
  },
  reducers: {
    setDownloadProgress: (state, action) => {
      const { trackId, progress } = action.payload;
      state.progress[trackId] = progress;
    },
    toggleOfflineMode: (state) => {
      state.isOfflineMode = !state.isOfflineMode;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadOfflineTracks.fulfilled, (state, action) => {
        state.downloadedTracks = action.payload;
      })
      .addCase(downloadTrack.fulfilled, (state, action) => {
        const track = action.payload;
        state.downloadedTracks[track.idTrack] = track;
        delete state.progress[track.idTrack];
      })
      .addCase(removeTrack.fulfilled, (state, action) => {
        const trackId = action.payload;
        delete state.downloadedTracks[trackId];
        delete state.progress[trackId];
      });
  },
});

export const { setDownloadProgress, toggleOfflineMode } = offlineSlice.actions;
export default offlineSlice.reducer;
