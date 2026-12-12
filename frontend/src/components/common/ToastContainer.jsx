import { AnimatePresence, motion } from "motion/react";
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  X,
} from "lucide-react";
import { useNotifications } from "../../context/NotificationContext";

const TONE_MAP = {
  success: {
    icon: CheckCircle2,
    border: "border-emerald-200",
    iconColor: "text-emerald-600",
    badgeBg: "bg-emerald-50",
  },
  error: {
    icon: AlertCircle,
    border: "border-rose-200",
    iconColor: "text-rose-600",
    badgeBg: "bg-rose-50",
  },
  warning: {
    icon: AlertTriangle,
    border: "border-amber-200",
    iconColor: "text-amber-600",
    badgeBg: "bg-amber-50",
  },
  info: {
    icon: Info,
    border: "border-blue-200",
    iconColor: "text-blue-600",
    badgeBg: "bg-blue-50",
  },
};

export default function ToastContainer() {
  const { toasts, dismissToast } = useNotifications();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-full max-w-sm flex-col gap-2.5 px-4 sm:px-0"
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => {
          const cfg = TONE_MAP[toast.type] || TONE_MAP.info;
          const Icon = cfg.icon;

          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 24, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 420, damping: 32 }}
              className={`pointer-events-auto flex items-start gap-3 rounded-xl border ${cfg.border} bg-white p-3.5 shadow-elevated`}
            >
              <div
                className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${cfg.badgeBg} ${cfg.iconColor}`}
              >
                <Icon className="h-4 w-4" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-slate-900">
                  {toast.title}
                </p>
                {toast.message && (
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {toast.message}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => dismissToast(toast.id)}
                aria-label="Dismiss notification"
                className="rounded-md p-1 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
