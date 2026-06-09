import { configureStore } from '@reduxjs/toolkit';
import wishlistReducer from './slices/wishlistSlice';
import compareReducer from './slices/compareSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    wishlist: wishlistReducer,
    compare: compareReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
