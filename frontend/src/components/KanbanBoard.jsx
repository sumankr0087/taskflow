import { Plus, Trash2, MoreHorizontal } from 'lucide-react';

const COLUMNS = [
  { key: 'todo',        label: 'To Do',        color: 'bg-gray-400' },
  { key: 'in_progress', label: 'In Progress',  color: 'bg-amber-400' },
  { key: 'in_review',   label: 'In Review',    color: 'bg-blue-400' },
  { key: 'done',        label: 'Done',         color: 'bg-green-500' },
];

const PRIORITY_CHIP = {
  low:    'bg-gray-100 text-gray-600',
  medium: 'bg-amber-100 text-amber-700',
  high:   'bg-red-100 text-red-700',
};

function TaskCard({ task, onStatusChange, onDelete }) {
  return (
    <div className="bg-white rounded-lg p-3 shadow-card border border-gray-100 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div className="text-sm font-medium leading-snug">{task.title}</div>
        <button onClick={() => onDelete(task.id)} className="text-gray-400 hover:text-red-500">
          <Trash2 size={14} />
        </button>
      </div>
      {task.description && (
        <p className="text-xs text-gray-500 line-clamp-2">{task.description}</p>
      )}
      <div className="flex items-center justify-between">
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${PRIORITY_CHIP[task.priority] || PRIORITY_CHIP.medium}`}>
          {task.priority}
        </span>
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task.id, e.target.value)}
          className="text-[11px] border border-gray-200 rounded px-1.5 py-0.5 bg-white focus:outline-none"
        >
          {COLUMNS.map((c) => <option key={c.key} value={c.key}>{c.label}</option>)}
        </select>
      </div>
    </div>
  );
}

export default function KanbanBoard({ tasks, onStatusChange, onDelete, onAdd }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-semibold">My Tasks (Kanban)</h2>
        <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={18} /></button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {COLUMNS.map((col) => {
          const list = tasks.filter((t) => t.status === col.key);
          return (
            <div key={col.key} className="bg-gray-50 rounded-lg p-3 min-h-[200px]">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <span className={`w-2 h-2 rounded-full ${col.color}`} />
                  {col.label}
                  <span className="text-xs text-gray-400">({list.length})</span>
                </div>
              </div>
              <div className="space-y-2">
                {list.map((t) => (
                  <TaskCard key={t.id} task={t} onStatusChange={onStatusChange} onDelete={onDelete} />
                ))}
              </div>
              <button
                onClick={() => onAdd(col.key)}
                className="mt-3 w-full flex items-center justify-center gap-1 text-xs text-gray-500 hover:text-brand-600 py-2 rounded border border-dashed border-gray-300 hover:border-brand-400"
              >
                <Plus size={12} /> Add Task
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
