import { ClipboardList, Activity, CheckCircle2 } from 'lucide-react';

function Card({ icon: Icon, iconBg, label, value, hint }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-card flex-1">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-lg grid place-items-center ${iconBg}`}>
          <Icon size={20} />
        </div>
        <div className="text-sm text-gray-500">{label}</div>
      </div>
      <div className="mt-3 text-3xl font-bold">{value}</div>
      <div className="text-xs text-gray-500 mt-1">{hint}</div>
    </div>
  );
}

export default function StatCards({ tasks }) {
  const total = tasks.length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const completed = tasks.filter((t) => t.status === 'done').length;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card icon={ClipboardList} iconBg="bg-blue-100 text-blue-600"
            label="Total Tasks" value={total} hint={`${total} total`} />
      <Card icon={Activity} iconBg="bg-amber-100 text-amber-600"
            label="In Progress" value={inProgress} hint="active now" />
      <Card icon={CheckCircle2} iconBg="bg-green-100 text-green-600"
            label="Completed" value={completed} hint="done" />

      <div className="bg-white rounded-xl p-5 shadow-card">
        <div className="text-sm text-gray-500">Task Completion</div>
        <div className="mt-3 flex items-center gap-4">
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 36 36" className="w-16 h-16 -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#eef2ff" strokeWidth="3.5" />
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="#7c3aed"
                strokeWidth="3.5" strokeDasharray={`${pct} ${100 - pct}`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 grid place-items-center text-sm font-bold">{pct}%</div>
          </div>
          <div className="text-xs text-gray-600 space-y-1">
            <div><span className="inline-block w-2 h-2 rounded-full bg-brand-500 mr-2" />Completed</div>
            <div><span className="inline-block w-2 h-2 rounded-full bg-amber-400 mr-2" />In Progress</div>
            <div><span className="inline-block w-2 h-2 rounded-full bg-gray-300 mr-2" />To Do</div>
          </div>
        </div>
      </div>
    </div>
  );
}
