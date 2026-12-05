import { useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import StatCards from './components/StatCards';
import KanbanBoard from './components/KanbanBoard';
import TaskFormModal from './components/TaskFormModal';
import { taskService } from './services/taskService';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [modal, setModal] = useState({ open: false, status: 'todo' });

  const load = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await taskService.list();
      setTasks(data);
    } catch (e) {
      setError(e.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleCreate = async (payload) => {
    const created = await taskService.create(payload);
    setTasks((prev) => [...prev, created]);
    setModal({ open: false, status: 'todo' });
  };

  const handleStatusChange = async (id, status) => {
    const updated = await taskService.updateStatus(id, status);
    setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this task?')) return;
    await taskService.remove(id);
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar onAdd={() => setModal({ open: true, status: 'todo' })} />
        <main className="flex-1 overflow-auto p-6 space-y-6">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg p-3">
              {error}
            </div>
          )}
          {loading ? (
            <div className="text-gray-500">Loading...</div>
          ) : (
            <>
              <StatCards tasks={tasks} />
              <KanbanBoard
                tasks={tasks}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
                onAdd={(status) => setModal({ open: true, status })}
              />
            </>
          )}
        </main>
      </div>

      <TaskFormModal
        open={modal.open}
        initialStatus={modal.status}
        onClose={() => setModal({ open: false, status: 'todo' })}
        onSubmit={handleCreate}
      />
    </div>
  );
}
