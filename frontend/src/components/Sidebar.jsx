import {
  LayoutGrid, FolderKanban, CheckSquare, Calendar, BarChart3,
  FileText, MessageSquare, Users, Settings, Sparkles,
} from 'lucide-react';

const nav = [
  { icon: LayoutGrid, label: 'Overview' },
  { icon: FolderKanban, label: 'Projects' },
  { icon: CheckSquare, label: 'Tasks', active: true },
  { icon: Calendar, label: 'Calendar' },
  { icon: BarChart3, label: 'Analytics' },
  { icon: FileText, label: 'Documents' },
  { icon: MessageSquare, label: 'Messages' },
  { icon: Users, label: 'Team' },
  { icon: Settings, label: 'Settings' },
];

export default function Sidebar() {
  return (
    <aside className="w-60 shrink-0 bg-white border-r border-gray-200 flex flex-col">
      <div className="h-16 flex items-center gap-2 px-5 border-b border-gray-200">
        <div className="w-8 h-8 rounded-lg bg-brand-500 grid place-items-center text-white font-bold">T</div>
        <span className="font-semibold">Workspace</span>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ icon: Icon, label, active }) => (
          <button
            key={label}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition
              ${active ? 'bg-brand-50 text-brand-600' : 'text-gray-600 hover:bg-gray-50'}`}
          >
            <Icon size={18} />
            {label}
          </button>
        ))}
      </nav>

      <div className="m-3 p-4 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
        <Sparkles size={20} />
        <div className="mt-2 text-sm font-semibold">Upgrade Plan</div>
        <div className="text-xs opacity-80 mt-0.5">Unlock premium features</div>
        <button className="mt-3 w-full bg-white/20 hover:bg-white/30 text-sm font-medium py-1.5 rounded-lg">
          Upgrade Now
        </button>
      </div>

      <div className="p-3 border-t border-gray-200 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-orange-400" />
        <div className="text-sm">
          <div className="font-semibold leading-tight">Suman Kumar</div>
          <div className="text-xs text-gray-500">Product Designer</div>
        </div>
      </div>
    </aside>
  );
}
