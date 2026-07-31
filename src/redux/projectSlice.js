import { createSlice } from '@reduxjs/toolkit';
import { PROJECTS_DATA } from '../data/projectsData';

const initialState = {
  projects: PROJECTS_DATA,
  activeCategory: 'All',
  selectedProjectId: null,
  searchQuery: '',
};

export const projectSlice = createSlice({
  name: 'projects',
  initialState,
  reducers: {
    setActiveCategory: (state, action) => {
      state.activeCategory = action.payload;
    },
    setSelectedProjectId: (state, action) => {
      state.selectedProjectId = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setActiveCategory, setSelectedProjectId, setSearchQuery } = projectSlice.actions;
export default projectSlice.reducer;
