// src/redux/slices/favouritesSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVOURITES_KEY = '@streambox_favourites';

export const loadFavourites = createAsyncThunk(
  'favourites/load',
  async (_, { rejectWithValue }) => {
    try {
      const stored = await AsyncStorage.getItem(FAVOURITES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {
    toggleFavourite: (state, action) => {
      const track = action.payload;
      const index = state.items.findIndex((item) => item.idTrack === track.idTrack);
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(track);
      }
      AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(state.items));
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavourites.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loadFavourites.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(loadFavourites.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;
