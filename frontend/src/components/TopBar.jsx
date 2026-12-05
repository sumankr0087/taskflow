import { Search, Filter, Plus, Bell, Settings } from 'lucide-react';

export default function TopBar({ onAdd }) {
  return (
    <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6">
      <div>
        <h1 className="text-xl font-bold leading-tight">Task</h1>
        <p className="text-xs text-gray-500">Manage and track your team's work</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="pl-9 pr-3 py-2 w-72 rounded-lg bg-gray-50 border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/30"
            placeholder="Search tasks..."
          />
        </div>

        <button className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 text-sm hover:bg-gray-50">
          <Filter size={16} /> Filter
        </button>

        <button
          onClick={onAdd}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium"
        >
          <Plus size={16} /> Add Task
        </button>

        <button className="p-2 rounded-lg hover:bg-gray-50"><Bell size={18} /></button>
        <button className="p-2 rounded-lg hover:bg-gray-50"><Settings size={18} /></button>
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-orange-400" />
      </div>
    </header>
  );
}
