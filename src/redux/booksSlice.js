import { createSlice } from '@reduxjs/toolkit';
import { books as initialBooks } from '../data';

const booksSlice = createSlice({
  name: 'books',
  initialState: {
    items: initialBooks,
  },
  reducers: {
    // --- THIS FUNCTION IS NOW UPDATED ---
    addBook: (state, action) => {
      // Instead of pushing to the old array, we create a brand new array
      // that includes all the old items (...state.items) plus the new one.
      state.items = [...state.items, action.payload];
    },
  },
});

export const { addBook } = booksSlice.actions;
export default booksSlice.reducer;