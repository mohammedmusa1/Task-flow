import {
  ArrowRightLeft,
  CheckCircle2,
  Edit3,
  PlusCircle,
  Shield,
  Trash2,
  User,
} from "lucide-react";
import { formatRelativeTime } from "../../utils/formatters";

const ACTION_META = {
  task_created: {
    icon: PlusCircle,
    tone: "bg-blue-50 text-blue-600",
  },
  task_completed: {
    icon: CheckCircle2,
    tone: "bg-emerald-50 text-emerald-600",
  },
  status_changed: {
    icon: ArrowRightLeft,
    tone: "bg-violet-50 text-violet-600",
  },
  task_updated: {
    icon: Edit3,
    tone: "bg-indigo-50 text-indigo-600",
  },
  task_deleted: {
    icon: Trash2,
    tone: "bg-rose-50 text-rose-600",
  },
  profile_updated: {
    icon: User,
    tone: "bg-slate-100 text-slate-600",
  },
  password_changed: {
    icon: Shield,
    tone: "bg-amber-50 text-amber-600",
  },
};

export default function RecentActivity({ activities = [] }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-slate-900">
            Recent Activity
          </h2>
          <p className="text-xs text-slate-500">
            Latest actions across your tasks and account
          </p>
        </div>
      </div>

      {activities.length === 0 ? (
        <p className="py-10 text-center text-xs text-slate-400">
          No recorded activity yet. Create or update a task to get started.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100">
          {activities.map((activity) => {
            const meta =
              ACTION_META[activity.action] || ACTION_META.task_updated;
            const Icon = meta.icon;

            return (
              <li
                key={activity._id}
                className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${meta.tone}`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-800">
                    {activity.summary}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    {formatRelativeTime(activity.createdAt)}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
