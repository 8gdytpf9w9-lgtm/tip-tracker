import { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import TripModal from './components/TripModal';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Stats from './pages/Stats';
import { getTrips, addTrip, updateTrip, deleteTrip } from './utils/storage';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [trips, setTrips] = useState(getTrips);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTrip, setEditingTrip] = useState(null);

  const refresh = useCallback(() => setTrips(getTrips()), []);

  const handleSave = (data) => {
    if (data.id) {
      updateTrip(data.id, data);
    } else {
      addTrip(data);
    }
    refresh();
  };

  const handleDelete = (id) => {
    deleteTrip(id);
    refresh();
  };

  const handleEdit = (trip) => {
    setEditingTrip(trip);
    setModalOpen(true);
  };

  const openAddModal = () => {
    setEditingTrip(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-lg mx-auto px-4 pt-6">
        {page === 'dashboard' && <Dashboard trips={trips} onAddTrip={openAddModal} />}
        {page === 'history' && (
          <History trips={trips} onEdit={handleEdit} onDelete={handleDelete} />
        )}
        {page === 'stats' && <Stats trips={trips} />}
      </div>

      <Navbar active={page} onChange={setPage} />

      <TripModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTrip(null);
        }}
        onSave={handleSave}
        editTrip={editingTrip}
      />
    </div>
  );
}
