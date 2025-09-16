import { configureStore } from '@reduxjs/toolkit';
import winsReducer from '../features/wins/winsSlice';

export const store = configureStore({
  reducer: {
    wins: winsReducer
  }
});

// Save to localStorage on any state change
store.subscribe(() => {
  const state = store.getState();
  localStorage.setItem('wins', JSON.stringify(state.wins.wins));
});

export default store;
