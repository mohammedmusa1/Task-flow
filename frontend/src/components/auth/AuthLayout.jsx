import { motion } from "motion/react";
import { CheckCircle2, Kanban, Layers, ShieldCheck } from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: Kanban,
    title: "Visual Kanban Workflow",
    text: "Move engineering work smoothly across To Do, In Progress, Review, and Completed.",
  },
  {
    icon: CheckCircle2,
    title: "Real-Time Operational Metrics",
    text: "Track completion velocity, overdue alerts, and weekly task throughput.",
  },
  {
    icon: ShieldCheck,
    title: "Secure & Persistent",
    text: "JWT-authenticated workspaces backed by MongoDB persistence.",
  },
];

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Left branding panel on desktop */}
      <div className="hidden lg:flex lg:w-[44%] xl:w-[42%] flex-col justify-between border-r border-slate-200 bg-white p-12">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-sm">
              <Layers className="h-5 w-5" />
            </div>
            <span className="text-lg font-bold tracking-tight text-slate-900">
              TaskFlow Ops
            </span>
          </div>

          <div className="mt-14 max-w-md">
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
              Engineering & DevOps Workspace
            </span>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900">
              Ship infrastructure and sprint work with clarity.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Organize priorities, monitor deadlines, and keep every deployment
              task visible from backlog to production.
            </p>
          </div>

          <div className="mt-10 space-y-5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                      {item.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-xs text-slate-400">
          TaskFlow Ops &middot; Production Task Management
        </p>
      </div>

      {/* Right form container */}
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-10 sm:px-8">
        <div className="mb-8 flex items-center gap-2.5 lg:hidden">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <Layers className="h-5 w-5" />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-900">
            TaskFlow Ops
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-card sm:p-8"
        >
          <div className="mb-6">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h2>
            <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
          </div>
          {children}
        </motion.div>
      </div>
    </div>
  );
}
