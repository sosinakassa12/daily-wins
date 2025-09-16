import { createSlice } from '@reduxjs/toolkit';

// Load initial state from localStorage
const loadWins = () => {
  try {
    const saved = localStorage.getItem('wins');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

const winsSlice = createSlice({
  name: 'wins',
  initialState: {
    wins: loadWins()
  },
  reducers: {
    addWin: (state, action) => {
      state.wins.push({
        id: Date.now(),
        text: action.payload,
        done: false,
        date: new Date().toISOString().split('T')[0]
      });
    },
    removeWin: (state, action) => {
      state.wins = state.wins.filter((w) => w.id !== action.payload);
    },
    editWin: (state, action) => {
      const { id, text } = action.payload;
      const win = state.wins.find((w) => w.id === id);
      if (win) win.text = text;
    },
    toggleDone: (state, action) => {
      const win = state.wins.find((w) => w.id === action.payload);
      if (win) win.done = !win.done;
    }
  }
});

export const { addWin, removeWin, editWin, toggleDone } = winsSlice.actions;
export const selectAllWins = (state) => state.wins.wins;

export default winsSlice.reducer;
