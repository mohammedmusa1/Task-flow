import { AnimatePresence, motion } from "motion/react";

// Adapted from the free "Toast: Stacked notifications" example:
// stacked toast notifications that use 3D-style transforms and opacity
// to push back into a visual stack, with AnimatePresence for enter/exit.
export default function ToastContainer({ notifications = [] }) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 sm:gap-3">
      <AnimatePresence>
        {notifications.map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            className="pointer-events-auto w-72 rounded-xl border border-white/10 bg-devops-panel p-4 shadow-xl"
            style={{
              transform: `scale(${1 - i * 0.04}) translateY(${i * -6}px)`,
              zIndex: notifications.length - i,
            }}
          >
            <p className="text-sm font-medium text-white">{n.title}</p>
            <p className="mt-0.5 text-xs text-slate-400">{n.time}</p>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
