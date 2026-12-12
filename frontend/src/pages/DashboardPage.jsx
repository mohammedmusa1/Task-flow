import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Kanban, Plus, RefreshCw } from "lucide-react";
import { dashboardService } from "../services/dashboardService";
import { extractErrorMessage } from "../services/api";
import { useAuth } from "../context/AuthContext";
import StatsGrid from "../components/dashboard/StatsGrid";
import WeeklyChart from "../components/dashboard/WeeklyChart";
import CompletionRing from "../components/dashboard/CompletionRing";
import RecentActivity from "../components/dashboard/RecentActivity";
import UpcomingTasks from "../components/dashboard/UpcomingTasks";
import LoadingSpinner from "../components/common/LoadingSpinner";
import ErrorState from "../components/common/ErrorState";
import Button from "../components/common/Button";
import TaskFormModal from "../components/tasks/TaskFormModal";
import { taskService } from "../services/taskService";
import { useNotifications } from "../context/NotificationContext";

export default function DashboardPage() {
  const { user } = useAuth();
  const { notify } = useNotifications();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [createOpen, setCreateOpen] = useState(false);

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await dashboardService.getStats();
      setStats(data);
    } catch (err) {
      setError(extractErrorMessage(err, "Failed to load dashboard metrics"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  useEffect(() => {
    const onMutated = () => loadDashboard();
    window.addEventListener("taskflow:tasks-mutated", onMutated);
    return () => window.removeEventListener("taskflow:tasks-mutated", onMutated);
  }, [loadDashboard]);

  const handleCreateTask = async (payload) => {
    const created = await taskService.create(payload);
    notify.success("Task created", `"${created.title}" added to ${created.status}.`);
    await loadDashboard();
  };

  if (loading && !stats) {
    return <LoadingSpinner label="Loading workspace metrics..." />;
  }

  if (error && !stats) {
    return <ErrorState message={error} onRetry={loadDashboard} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-slate-900">
            Welcome back, {user?.name?.split(" ")[0] || "Engineer"}
          </h2>
          <p className="mt-0.5 text-sm text-slate-500">
            Here is your live task throughput, completion rate, and recent updates.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button variant="secondary" size="sm" onClick={loadDashboard}>
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
          <Link to="/kanban">
            <Button variant="secondary" size="sm">
              <Kanban className="h-3.5 w-3.5" />
              Open Board
            </Button>
          </Link>
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Plus className="h-4 w-4" />
            Create Task
          </Button>
        </div>
      </div>

      <StatsGrid summary={stats?.summary} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <WeeklyChart data={stats?.weeklyProductivity || []} />
        </div>
        <div className="lg:col-span-5">
          <CompletionRing
            completionPercentage={stats?.summary?.completionPercentage || 0}
            summary={stats?.summary}
            priorityDistribution={stats?.priorityDistribution}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <UpcomingTasks tasks={stats?.upcomingTasks || []} />
        </div>
        <div className="lg:col-span-6">
          <RecentActivity activities={stats?.recentActivities || []} />
        </div>
      </div>

      <TaskFormModal
        isOpen={createOpen}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreateTask}
      />
    </div>
  );
}
