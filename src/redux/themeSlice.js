import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  darkMode: true,
  accentColor: '#D6B36A',
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode;
    },
    setDarkMode: (state, action) => {
      state.darkMode = action.payload;
    },
    setAccentColor: (state, action) => {
      state.accentColor = action.payload;
    },
  },
});

export const { toggleDarkMode, setDarkMode, setAccentColor } = themeSlice.actions;
export default themeSlice.reducer;
