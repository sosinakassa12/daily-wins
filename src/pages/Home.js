import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addWin,
  removeWin,
  editWin,
  toggleDone,
  selectAllWins
} from '../features/wins/winsSlice';
import WinInput from '../components/WinInput';
import WinList from '../components/WinList';

const Home = () => {
  const dispatch = useDispatch();
  const wins = useSelector(selectAllWins);

  const handleAddWin = (newWin) => {
    dispatch(addWin(newWin));
  };

  const handleRemoveWin = (id) => {
    dispatch(removeWin(id));
  };

  const handleEditWin = (id, text) => {
    dispatch(editWin({ id, text }));
  };

  const handleToggleDone = (id) => {
    dispatch(toggleDone(id));
  };

  return (
    <main className="main-content">
      <WinInput onAddWin={handleAddWin} />
      <WinList
        wins={wins}
        onEdit={handleEditWin}
        onRemove={handleRemoveWin}
        onToggleDone={handleToggleDone}
      />
    </main>
  );
};

export default Home;
