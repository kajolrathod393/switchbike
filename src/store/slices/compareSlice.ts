import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface CompareState {
  items: string[];
}

const initialState: CompareState = { items: [] };

const compareSlice = createSlice({
  name: 'compare',
  initialState,
  reducers: {
    addToCompare(state, action: PayloadAction<string>) {
      if (state.items.length < 3 && !state.items.includes(action.payload)) {
        state.items.push(action.payload);
      }
    },
    removeFromCompare(state, action: PayloadAction<string>) {
      state.items = state.items.filter(id => id !== action.payload);
    },
    clearCompare(state) {
      state.items = [];
    },
  },
});

export const { addToCompare, removeFromCompare, clearCompare } = compareSlice.actions;
export default compareSlice.reducer;
