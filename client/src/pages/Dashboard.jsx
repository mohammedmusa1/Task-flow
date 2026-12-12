import { useEffect, useState } from "react";
import { fetchStats, fetchTasks } from "../lib/api";
import { motion } from "motion/react";
import StatsCards from "../components/StatsCards";
import TaskBoard from "../components/TaskBoard";
import ToastContainer from "../components/ToastContainer";
import { useSidebar } from "../context/SidebarContext";

export default function Dashboard() {
  const { setSidebarOpen } = useSidebar();
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const notifications = [
    { id: "1", title: "CI pipeline passed", time: "2m ago", tone: "success" },
    { id: "2", title: "New deployment", time: "5m ago", tone: "accent" },
  ];

  useEffect(() => {
    (async () => {
      const t = await fetchTasks();
      setTasks(t);
      const s = await fetchStats(t);
      setStats(s);
    })();
  }, []);

  useEffect(() => {
    if (showToast) {
      const id = setTimeout(() => setShowToast(false), 3000);
      return () => clearTimeout(id);
    }
  }, [showToast]);

  const show = (msg) => {
    setToastMsg(msg);
    setShowToast(true);
  };

  return (
    <section className="flex flex-1 overflow-x-auto">
      <div className="w-full">
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ staggerChildren: 0.1, delayChildren: 0.1 }}
        >
          {/* Stats */}
          <StatsCards data={stats} />

          {/* Task Board */}
          <TaskBoard tasks={tasks} onUpdate={setTasks} onShow={show} />
        </motion.div>

        <ToastContainer notifications={notifications} />
      </div>
    </section>
  );
}
