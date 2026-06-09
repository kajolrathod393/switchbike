import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface WishlistState {
  items: string[];
}

const stored = localStorage.getItem('switchbike_wishlist');
const initialState: WishlistState = {
  items: stored ? JSON.parse(stored) : [],
};

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {
    toggleWishlist(state, action: PayloadAction<string>) {
      const idx = state.items.indexOf(action.payload);
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.push(action.payload);
      }
      localStorage.setItem('switchbike_wishlist', JSON.stringify(state.items));
    },
    clearWishlist(state) {
      state.items = [];
      localStorage.removeItem('switchbike_wishlist');
    },
  },
});

export const { toggleWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
