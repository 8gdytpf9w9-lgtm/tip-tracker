import { useState } from 'react';
import Navbar from './components/Navbar';
import TransactionModal from './components/TransactionModal';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Stats from './pages/Stats';
import GoalSettings from './pages/GoalSettings';
import { useTransactionStore } from './store/transactionStore';
import type { Transaction } from './types';

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  const addTransaction = useTransactionStore((s) => s.addTransaction);
  const updateTransaction = useTransactionStore((s) => s.updateTransaction);

  const handleSave = (tx: Omit<Transaction, 'id'>) => {
    if (editingTx) {
      updateTransaction(editingTx.id, tx);
    } else {
      addTransaction(tx);
    }
  };

  const handleEdit = (tx: Transaction) => {
    setEditingTx(tx);
    setModalOpen(true);
  };

  const openAddModal = () => {
    setEditingTx(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen pb-20">
      <div className="max-w-lg mx-auto px-4 pt-4">
        {page === 'dashboard' && <Dashboard onAddTransaction={openAddModal} />}
        {page === 'history' && <History onEdit={handleEdit} />}
        {page === 'stats' && <Stats />}
        {page === 'goal' && <GoalSettings />}
      </div>

      <Navbar active={page} onChange={setPage} />

      <TransactionModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTx(null);
        }}
        onSave={handleSave}
        editTransaction={editingTx}
      />
    </div>
  );
}
