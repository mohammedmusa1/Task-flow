import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import TaskFormModal from "../tasks/TaskFormModal";
import { taskService } from "../../services/taskService";
import { useNotifications } from "../../context/NotificationContext";

export default function AppLayout() {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [quickTaskOpen, setQuickTaskOpen] = useState(false);
  const location = useLocation();
  const { notify } = useNotifications();

  const handleQuickCreate = async (payload) => {
    const created = await taskService.create(payload);
    notify.success("Task created", `"${created.title}" added to ${created.status}.`);
    window.dispatchEvent(new CustomEvent("taskflow:tasks-mutated"));
  };

  return (
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        mobileOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onQuickCreateTask={() => setQuickTaskOpen(true)}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="mx-auto max-w-7xl"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>

      <TaskFormModal
        isOpen={quickTaskOpen}
        onClose={() => setQuickTaskOpen(false)}
        onSubmit={handleQuickCreate}
      />
    </div>
  );
}
