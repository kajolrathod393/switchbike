import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UIState {
  darkMode: boolean;
  mobileMenuOpen: boolean;
  searchQuery: string;
  bookingModalOpen: boolean;
  bookingBikeId: string | null;
}

const storedDark = localStorage.getItem('switchbike_dark');
const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;

const initialState: UIState = {
  darkMode: storedDark !== null ? storedDark === 'true' : prefersDark,
  mobileMenuOpen: false,
  searchQuery: '',
  bookingModalOpen: false,
  bookingBikeId: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
      localStorage.setItem('switchbike_dark', String(state.darkMode));
      if (state.darkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    },
    setDarkMode(state, action: PayloadAction<boolean>) {
      state.darkMode = action.payload;
      localStorage.setItem('switchbike_dark', String(action.payload));
    },
    toggleMobileMenu(state) {
      state.mobileMenuOpen = !state.mobileMenuOpen;
    },
    closeMobileMenu(state) {
      state.mobileMenuOpen = false;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    openBookingModal(state, action: PayloadAction<string>) {
      state.bookingModalOpen = true;
      state.bookingBikeId = action.payload;
    },
    closeBookingModal(state) {
      state.bookingModalOpen = false;
      state.bookingBikeId = null;
    },
  },
});

export const {
  toggleDarkMode,
  setDarkMode,
  toggleMobileMenu,
  closeMobileMenu,
  setSearchQuery,
  openBookingModal,
  closeBookingModal,
} = uiSlice.actions;
export default uiSlice.reducer;
