import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  initialLoader: true,
  mobileMenuOpen: false,
  videoModalOpen: false,
  videoUrl: null,
  cursorVariant: 'default',
  cursorText: '',
  toasts: [],
};

export const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setInitialLoader: (state, action) => {
      state.initialLoader = action.payload;
    },
    toggleMobileMenu: (state) => {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    setMobileMenuOpen: (state, action) => {
      state.mobileMenuOpen = action.payload;
    },
    openVideoModal: (state, action) => {
      state.videoModalOpen = true;
      state.videoUrl = action.payload;
    },
    closeVideoModal: (state) => {
      state.videoModalOpen = false;
      state.videoUrl = null;
    },
    setCursorVariant: (state, action) => {
      state.cursorVariant = action.payload.variant;
      state.cursorText = action.payload.text || '';
    },
    resetCursor: (state) => {
      state.cursorVariant = 'default';
      state.cursorText = '';
    },
    addToast: (state, action) => {
      const id = Date.now().toString();
      state.toasts.push({ id, ...action.payload });
    },
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const {
  setInitialLoader,
  toggleMobileMenu,
  setMobileMenuOpen,
  openVideoModal,
  closeVideoModal,
  setCursorVariant,
  resetCursor,
  addToast,
  removeToast,
} = uiSlice.actions;

export default uiSlice.reducer;
