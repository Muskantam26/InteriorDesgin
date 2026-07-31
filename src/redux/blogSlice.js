import { createSlice } from '@reduxjs/toolkit';
import { BLOG_DATA } from '../data/blogData';

const initialState = {
  posts: BLOG_DATA,
  selectedCategory: 'All',
  selectedTag: null,
  searchQuery: '',
};

export const blogSlice = createSlice({
  name: 'blog',
  initialState,
  reducers: {
    setSelectedCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },
    setSelectedTag: (state, action) => {
      state.selectedTag = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
  },
});

export const { setSelectedCategory, setSelectedTag, setSearchQuery } = blogSlice.actions;
export default blogSlice.reducer;
