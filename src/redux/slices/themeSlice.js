// src/redux/slices/themeSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';

const THEME_KEY = '@streambox_theme';

// Load theme preference
export const loadTheme = createAsyncThunk(
  'theme/load',
  async (_, { rejectWithValue }) => {
    try {
      const stored = await AsyncStorage.getItem(THEME_KEY);
      return stored === 'light' ? 'light' : 'dark';
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: 'dark', // default to dark mode
  },
  reducers: {
    toggleTheme: (state) => {
      state.mode = state.mode === 'dark' ? 'light' : 'dark';
      AsyncStorage.setItem(THEME_KEY, state.mode);
    },
    setTheme: (state, action) => {
      state.mode = action.payload;
      AsyncStorage.setItem(THEME_KEY, action.payload);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(loadTheme.fulfilled, (state, action) => {
      state.mode = action.payload;
    });
  },
});

export const { toggleTheme, setTheme } = themeSlice.actions;
export default themeSlice.reducer;